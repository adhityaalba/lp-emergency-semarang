import { readFile } from 'node:fs/promises';
import pg from 'pg';
import { databaseOptions } from '../lib/db-options.mjs';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL belum ada. Isi .env.local dari koneksi Neon sebelum menjalankan db:seed.');
}

const articles = JSON.parse(await readFile(new URL('../content/articles.json', import.meta.url), 'utf8'));
const client = new pg.Client(databaseOptions(process.env.DATABASE_URL, {
  connectionTimeoutMillis: 10000,
}));

await client.connect();
try {
  await client.query('BEGIN');
  await client.query(`
    CREATE TABLE IF NOT EXISTS articles (
      slug text PRIMARY KEY,
      title text NOT NULL,
      published_date date NOT NULL,
      modified_date date NOT NULL,
      seo_title text NOT NULL,
      description text NOT NULL,
      image text NOT NULL,
      image_alt text NOT NULL,
      tags jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(tags) = 'array'),
      body_html text NOT NULL,
      is_published boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `);

  await client.query('CREATE INDEX IF NOT EXISTS articles_published_date_idx ON articles (published_date DESC, slug)');

  let inserted = 0;
  for (const article of articles) {
    const result = await client.query(`
      INSERT INTO articles (
        slug, title, published_date, modified_date, seo_title,
        description, image, image_alt, tags, body_html
      ) VALUES ($1, $2, $3::date, $4::date, $5, $6, $7, $8, $9::jsonb, $10)
      ON CONFLICT (slug) DO NOTHING
      RETURNING slug
    `, [
      article.slug, article.title, article.date, article.modified, article.seoTitle,
      article.description, article.image, article.imageAlt, JSON.stringify(article.tags), article.body,
    ]);
    inserted += result.rowCount;
  }

  const { rows: [{ count }] } = await client.query('SELECT count(*)::int AS count FROM articles');
  await client.query('COMMIT');
  console.log(`Selesai: ${inserted} artikel baru, ${count} artikel total di database.`);
} catch (error) {
  await client.query('ROLLBACK').catch(() => {});
  throw error;
} finally {
  await client.end();
}
