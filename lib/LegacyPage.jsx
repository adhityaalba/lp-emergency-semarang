import Script from 'next/script';
import { contentFromHtml } from './metadata';

export default function LegacyPage({ html }) {
  const { body, schema, hasJourney } = contentFromHtml(html);
  return <>
    {schema.map((json, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />)}
    <div id="legacy-site" dangerouslySetInnerHTML={{ __html: body }} />
    <Script src="/assets/js/main.js" strategy="afterInteractive" />
    {hasJourney && <Script src="/assets/js/jelajah.js" strategy="afterInteractive" />}
  </>;
}
