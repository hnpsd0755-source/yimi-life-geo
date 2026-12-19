import { siteUrl } from "./siteUrl";

// Articles can identify the publisher without repeating the full company profile.
export const publisherIdentity = {
  "@type": "Organization",
  "@id": siteUrl("/#organization"),
  name: "YimiLife",
  url: siteUrl("/"),
  logo: siteUrl("/homepage/P2/Yimilife-logo.png"),
};
