// Prepends the GitHub Pages sub-path (e.g. "/portafolio-web-parra") to a
// root-relative asset path. Next's static export doesn't do this
// automatically for next/image when `images.unoptimized` is set, unlike it
// does for CSS, scripts and internal links.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string): string {
  return `${basePath}${path}`;
}
