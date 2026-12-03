import LegacyPage from '../lib/LegacyPage';
import { metadataFromHtml } from '../lib/metadata';
import { renderHome } from '../lib/site';

export const dynamic = 'force-dynamic';
export async function generateMetadata() { return metadataFromHtml(await renderHome()); }
export default async function Home() { return <LegacyPage html={await renderHome()} />; }
