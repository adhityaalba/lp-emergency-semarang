import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { renderNews } from '../../lib/site';

export const metadata = metadataFromHtml(renderNews());
export default function News() { return <LegacyPage html={renderNews()} />; }
