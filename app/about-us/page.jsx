import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { renderAbout } from '../../lib/site';

export const metadata = metadataFromHtml(renderAbout());
export default function About() { return <LegacyPage html={renderAbout()} />; }
