import LegacyPage from '../../lib/LegacyPage';
import { metadataFromHtml } from '../../lib/metadata';
import { renderContact } from '../../lib/site';

export const metadata = metadataFromHtml(renderContact());
export default function Contact() { return <LegacyPage html={renderContact()} />; }
