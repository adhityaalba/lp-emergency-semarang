import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { renderNews } from '../../lib/site';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { return metadataFromHtml(await renderNews()); }
export default async function News() { return <LegacyPage html={await renderNews()} />; }
