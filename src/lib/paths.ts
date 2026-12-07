/**
 * Prefix a site-root path with Astro's configured `base`
 * (e.g. `/finuraai-preview/` on GitHub Pages, `/` on a root domain).
 */
export function withBase(path = '/'): string {
  if (/^(https?:|mailto:|tel:)/i.test(path)) return path;
  if (path.startsWith('#')) return path;

  const base = import.meta.env.BASE_URL || '/';
  const hashIndex = path.indexOf('#');
  const withHash = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);

  const queryIndex = withHash.indexOf('?');
  const pathname = queryIndex === -1 ? withHash : withHash.slice(0, queryIndex);
  const query = queryIndex === -1 ? '' : withHash.slice(queryIndex);

  const clean = pathname.replace(/^\/+|\/+$/g, '');
  const prefix = base.endsWith('/') ? base : `${base}/`;

  if (!clean) {
    return `${prefix}${query}${hash}`;
  }

  // Asset files keep no trailing slash; page routes get one (trailingSlash: always).
  const looksLikeFile = /\.[a-zA-Z0-9]{1,8}$/.test(clean);
  return looksLikeFile
    ? `${prefix}${clean}${query}${hash}`
    : `${prefix}${clean}/${query}${hash}`;
}

/** Strip the configured base from a pathname for active-nav checks. */
export function stripBase(pathname: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let path = pathname.replace(/\/$/, '') || '/';
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/';
  }
  return path.startsWith('/') ? path : `/${path}`;
}
