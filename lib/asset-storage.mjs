const imagePrefix = '/assets/img/';
const projectPath = '/al-lail/';

export function assetUrl(path) {
  if (!path?.startsWith(imagePrefix)) return path;

  const base = process.env.URL_ASSET_STORAGE?.trim().replace(/\/+$/, '');
  if (!base) throw new Error('URL_ASSET_STORAGE is required to render images.');

  const name = path.slice(imagePrefix.length).replaceAll('/', '--');
  return `${base}${projectPath}img--${name}`;
}

export function assetUrlsInHtml(html) {
  return html.replace(/(^|["'(=\s])\/assets\/img\/([\w./-]+\.(?:avif|gif|jpe?g|png|svg|webp))/gi,
    (_, prefix, name) => `${prefix}${assetUrl(`${imagePrefix}${name}`)}`);
}
