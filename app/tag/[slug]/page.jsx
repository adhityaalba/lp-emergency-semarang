import { notFound } from 'next/navigation';
import LegacyPage from '../../../lib/LegacyPage';
import { metadataFromHtml } from '../../../lib/metadata';
import { tags, renderTag } from '../../../lib/site';

export const dynamicParams = false;
export function generateStaticParams() { return tags.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const html = renderTag(slug);
  return html ? metadataFromHtml(html) : {};
}
export default async function Tag({ params }) {
  const { slug } = await params;
  const html = renderTag(slug);
  if (!html) notFound();
  return <LegacyPage html={html} />;
}
