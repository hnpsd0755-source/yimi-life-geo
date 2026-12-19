import { siteUrl } from "./siteUrl";

export function breadcrumbs(trail: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", href: "/" }, ...trail].map(({ name, href }, i) => ({
      "@type": "ListItem", position: i + 1, name, item: siteUrl(href),
    })),
  };
}
