import articlesJson from '../content/articles.json';
import imageSizes from '../content/image-sizes.json';
import { setSizes, homePage, aboutPage, contactPage, newsPage, tagPage, articlePage, notFoundPage } from '../legacy/pages.mjs';

setSizes(imageSizes);

export const articles = [...articlesJson].sort((a, b) => b.date.localeCompare(a.date));
export const tags = [...new Map(articles.flatMap((article) => article.tags.map((tag) => [tag.slug, tag]))).values()];

export const getTagArticles = (slug) => articles.filter((article) => article.tags.some((tag) => tag.slug === slug));

export const renderHome = () => homePage(articles);
export const renderAbout = () => aboutPage();
export const renderContact = () => contactPage();
export const renderNews = () => newsPage(articles);
export const renderNotFound = () => notFoundPage();

export function renderTag(slug) {
  const tag = tags.find((item) => item.slug === slug);
  if (!tag) return null;
  return tagPage(tag, getTagArticles(slug));
}

export function renderArticle(slug) {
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
