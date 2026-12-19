export const productionOrigin = "https://www.yimilife.com";
const previewOrigin = "https://yimi-life-geo.vercel.app";
const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "";
const mode = process.env.SITE_MODE ?? "preview";

// A Next.js production build can still be a private review deployment.
if (mode !== "preview" && mode !== "production") {
  throw new Error("SITE_MODE must be preview or production.");
}

export const isPublicSite = mode === "production";
if (isPublicSite) {
  if (configured !== productionOrigin && configured !== productionOrigin + "/") {
    throw new Error("Production requires NEXT_PUBLIC_SITE_URL=https://www.yimilife.com.");
  }
  if (
    process.env.NODE_ENV === "development" ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
  ) {
    throw new Error("SITE_MODE=production is not allowed in development or Vercel previews.");
  }
}

const url = new URL(configured || previewOrigin);
const isLocal = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
if (!isPublicSite && (
  !(isLocal || url.hostname.endsWith(".vercel.app")) ||
  !(url.protocol === "https:" || (isLocal && url.protocol === "http:")) ||
  url.pathname !== "/" || url.username || url.password || url.search || url.hash
)) {
  throw new Error("Preview requires a local or Vercel origin. Set SITE_MODE=production only for the official domain.");
}

export const siteOrigin = url.origin;

export function siteUrl(path = "/") {
  return new URL(path, siteOrigin).href;
}
