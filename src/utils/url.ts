/**
 * Builds an internal link that respects the site's base path.
 *
 * The site lives at /PassionProject/ on GitHub Pages, so a link to "/blog"
 * has to become "/PassionProject/blog". Use this for every internal link
 * and for files in /public:
 *
 *   url('/')        -> '/PassionProject/'
 *   url('/blog')    -> '/PassionProject/blog'
 *   url('blog/my-post') -> '/PassionProject/blog/my-post'
 */
export function url(path = '/'): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
