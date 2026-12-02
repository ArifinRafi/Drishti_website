/**
 * The site's public address, used for share images, the sitemap and robots.txt.
 *
 * Order: NEXT_PUBLIC_SITE_URL if set, else the Vercel project's production
 * domain, else https://drishti.roboway.tech. Local dev uses localhost.
 * Share previews need an absolute public address, never localhost.
 */
const fromEnv =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  (process.env.NODE_ENV === "production" ? "https://drishti.roboway.tech" : "http://localhost:3000");

export const SITE_URL = fromEnv.replace(/\/$/, "");
