"use client";

import { useEffect } from "react";

// Old detail-page fragments are only available in the browser.
export function SharedSpecificationBookmarks({ href, aliases }: {
  href: string;
  aliases?: Record<string, string>;
}) {
  useEffect(() => {
    function followBookmark() {
      const id = window.location.hash.slice(1);
      const target = id === "specification-title" || id === "technical-specifications"
        ? href
        : aliases && Object.hasOwn(aliases, id) ? aliases[id] : undefined;
      if (!target) return;
      const url = new URL(target, window.location.origin);
      url.search = window.location.search;
      window.location.replace(url.href);
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, [href, aliases]);

  return null;
}
