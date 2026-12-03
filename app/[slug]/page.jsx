import { notFound } from 'next/navigation';
import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { renderArticle } from '../../lib/site';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const html = await renderArticle(slug);
  return html ? metadataFromHtml(html) : {};
}
export default async function Article({ params }) {
  const { slug } = await params;
  const html = await renderArticle(slug);
  if (!html) notFound();
  return <LegacyPage html={html} />;
}
