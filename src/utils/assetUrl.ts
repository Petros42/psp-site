/**
 * Resolves root-relative public asset paths (e.g. "/pdfs/...", "/videos/...", "/photos/...")
 * against Vite's BASE_URL so local files work identically on root domains and GitHub Pages subpaths.
 */
export function resolveAssetUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    return `${normalizedBase}${trimmed.slice(1)}`;
  }
  return trimmed;
}
