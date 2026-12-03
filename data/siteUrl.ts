const demoUrl = "https://yimi-life-geo.vercel.app";
const configuredUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || demoUrl);

if (
  !["http:", "https:"].includes(configuredUrl.protocol) ||
  configuredUrl.pathname !== "/" ||
  configuredUrl.username || configuredUrl.password || configuredUrl.search || configuredUrl.hash
) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query or fragment.");
}

export const siteOrigin = configuredUrl.origin;
export const isDemoSite =
  configuredUrl.hostname.endsWith(".vercel.app") ||
  ["localhost", "127.0.0.1", "[::1]"].includes(configuredUrl.hostname);

export function siteUrl(path = "/") {
  return new URL(path, siteOrigin).href;
}
