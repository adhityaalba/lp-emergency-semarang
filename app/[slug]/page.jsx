import { notFound } from 'next/navigation';
import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { articles, renderArticle } from '../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return articles.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const html = renderArticle(slug);
  return html ? metadataFromHtml(html) : {};
}
export default async function Article({ params }) {
  const { slug } = await params;
  const html = renderArticle(slug);
  if (!html) notFound();
  return <LegacyPage html={html} />;
}
