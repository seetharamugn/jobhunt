/**
 * Site-wide configuration. Values come from the environment only;
 * see .env.example for the full list.
 */
export function getSiteUrl(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL;
  if (!raw) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL is not set. Copy .env.example to .env.local and fill it in.",
    );
  }
  return new URL(raw);
}
