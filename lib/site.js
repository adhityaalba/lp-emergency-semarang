import articlesJson from '../content/articles.json';
import imageSizes from '../content/image-sizes.json';
import pg from 'pg';
import { cache } from 'react';
import { databaseOptions } from './db-options.mjs';
import { setSizes, homePage, aboutPage, contactPage, newsPage, tagPage, articlePage, notFoundPage } from '../legacy/pages.mjs';

setSizes(imageSizes);

let pool;
const database = () => {
  if (!pool) {
    pool = new pg.Pool(databaseOptions(process.env.DATABASE_URL, {
      max: 2,
      connectionTimeoutMillis: 5000,
    }));
    pool.on('error', (error) => console.error('Idle database connection lost:', error.code || error.message));
  }
  return pool;
};

export const getArticles = cache(async () => {
  if (!process.env.DATABASE_URL) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('DATABASE_URL is required to read articles in production.');
    }
    return [...articlesJson].sort((a, b) => b.date.localeCompare(a.date));
  }

  const query = `
    SELECT slug, title,
      to_char(published_date, 'YYYY-MM-DD') AS date,
      to_char(modified_date, 'YYYY-MM-DD') AS modified,
      seo_title AS "seoTitle", description, image, image_alt AS "imageAlt",
      tags, body_html AS body
    FROM articles
    WHERE is_published = true
    ORDER BY published_date DESC, slug
  `;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { rows } = await database().query(query);
      return rows;
    } catch (error) {
      const codes = [error.code, ...(error.errors || []).map((item) => item.code)];
      const temporary = codes.some((code) => ['ETIMEDOUT', 'EHOSTUNREACH', 'ECONNRESET'].includes(code));
      if (!temporary || attempt === 2) throw error;
      await new Promise((resolve) => setTimeout(resolve, 300 * (attempt + 1)));
    }
  }
});

export const renderHome = async () => homePage(await getArticles());
export const renderAbout = () => aboutPage();
export const renderContact = () => contactPage();
export const renderNews = async () => newsPage(await getArticles());
export const renderNotFound = () => notFoundPage();

export async function renderTag(slug) {
  const articles = await getArticles();
  const tags = [...new Map(articles.flatMap((article) => article.tags.map((tag) => [tag.slug, tag]))).values()];
  const tag = tags.find((item) => item.slug === slug);
  if (!tag) return null;
  return tagPage(tag, articles.filter((article) => article.tags.some((item) => item.slug === slug)));
}

export async function renderArticle(slug) {
  const articles = await getArticles();
  const index = articles.findIndex((article) => article.slug === slug);
  if (index < 0) return null;
  const article = articles[index];
  const articleTags = new Set(article.tags.map((tag) => tag.slug));
  const related = articles
    .map((candidate, candidateIndex) => ({
      candidate,
      score: candidate.tags.filter((tag) => articleTags.has(tag.slug)).length * 1000 - Math.abs(index - candidateIndex),
    }))
    .filter(({ candidate }) => candidate !== article)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
  return articlePage(article, related);
}
