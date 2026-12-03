import LegacyPage from '../lib/LegacyPage';
import { metadataFromHtml } from '../lib/metadata';
import { renderHome } from '../lib/site';

export const metadata = metadataFromHtml(renderHome());
export default function Home() { return <LegacyPage html={renderHome()} />; }
