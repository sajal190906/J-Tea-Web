const FALLBACK_SITE_URL = "https://j-tea.vercel.app";

/**
 * Resolves the canonical public origin for OpenGraph URLs, sitemaps,
 * and Android App Links deep-link targets without trailing slashes.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return normalizeOrigin(explicit);
  }

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) {
    return normalizeOrigin(`https://${vercelProd}`);
  }

  const vercelPreview = process.env.VERCEL_URL?.trim();
  if (vercelPreview) {
    return normalizeOrigin(`https://${vercelPreview}`);
  }

  return FALLBACK_SITE_URL;
}

export function getSiteHost(): string {
  try {
    return new URL(getSiteUrl()).host;
  } catch {
    return "j-tea.vercel.app";
  }
}

function normalizeOrigin(raw: string): string {
  const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return withProtocol.replace(/\/+$/, "");
}
