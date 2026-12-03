import { notFound } from 'next/navigation';
import LegacyPage from '../../../lib/LegacyPage';
import { metadataFromHtml } from '../../../lib/metadata';
import { renderTag } from '../../../lib/site';

export const dynamic = 'force-dynamic';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const html = await renderTag(slug);
  return html ? metadataFromHtml(html) : {};
}
export default async function Tag({ params }) {
  const { slug } = await params;
  const html = await renderTag(slug);
  if (!html) notFound();
  return <LegacyPage html={html} />;
}
