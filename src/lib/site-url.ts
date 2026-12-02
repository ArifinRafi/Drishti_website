/**
 * The site's public address, used for share images, the sitemap and robots.txt.
 * Set NEXT_PUBLIC_SITE_URL (e.g. https://drishti.example.com) when you deploy.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
