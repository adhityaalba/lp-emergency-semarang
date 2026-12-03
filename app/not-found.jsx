import LegacyPage from '../lib/LegacyPage';
import { metadataFromHtml } from '../lib/metadata';
import { renderNotFound } from '../lib/site';

export const metadata = metadataFromHtml(renderNotFound());
export default function NotFound() { return <LegacyPage html={renderNotFound()} />; }
