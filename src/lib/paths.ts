/**
 * Prefix a site-root path with Astro's configured `base`
 * (e.g. `/finuraai-preview/` on GitHub Pages).
 */
export function withBase(path = '/'): string {
  if (/^(https?:|mailto:|tel:)/i.test(path)) return path;
  if (path.startsWith('#')) return path;

  const base = import.meta.env.BASE_URL || '/';
  const hashIndex = path.indexOf('#');
  const pathname = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);

  const clean = pathname.replace(/^\//, '');
  if (!clean) {
    // Home: prefer BASE_URL without forcing a trailing slash mismatch
    const home = base.endsWith('/') && base !== '/' ? base.slice(0, -1) : base;
    return `${home || '/'}${hash}`;
  }

  const prefix = base.endsWith('/') ? base : `${base}/`;
  return `${prefix}${clean}${hash}`;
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
