const decode = (value) => value
  ?.replace(/&quot;/g, '"')
  .replace(/&gt;/g, '>')
  .replace(/&lt;/g, '<')
  .replace(/&amp;/g, '&');

const extract = (html, pattern) => decode(html.match(pattern)?.[1]);

export function metadataFromHtml(html) {
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
  const title = extract(head, /<title>([^<]*)<\/title>/);
  const description = extract(head, /<meta name="description" content="([^"]*)">/);
  const canonical = extract(head, /<link rel="canonical" href="([^"]*)">/);
  const image = extract(head, /<meta property="og:image" content="([^"]*)">/);
  const type = extract(head, /<meta property="og:type" content="([^"]*)">/);
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'Ambulance AL-LAIL',
      locale: 'id_ID',
      type,
      images: image ? [{ url: image }] : [],
    },
    twitter: { card: 'summary_large_image' },
  };
}

export function contentFromHtml(html) {
  const body = html.match(/<body>([\s\S]*?)<\/body>/)?.[1] ?? '';
  const head = html.match(/<head>([\s\S]*?)<\/head>/)?.[1] ?? '';
  const schema = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => match[1]);
  return { body, schema, hasJourney: head.includes('/assets/css/jelajah.css') };
}
