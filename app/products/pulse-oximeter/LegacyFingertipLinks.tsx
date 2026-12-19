"use client";

import { useEffect } from "react";

const fingertipAnchors = new Set([
  "pulse-oximeter-models", "pulse-oximeter-models-title", "fingertip-portfolio",
  "all-fingertip-models", "fingertip-specifications", "fingertip-specifications-title",
  "fingertip-specification-title", "fingertip-ordering", "bluetooth-pulse-oximeters",
  "private-label-options", "private-label-options-title", "model-documents",
  "model-documents-title", "sourcing-guides-title",
]);

// Fragments from old bookmarks are only available in the browser.
export function LegacyFingertipLinks() {
  useEffect(() => {
    function followBookmark() {
      const { hash, search } = window.location;
      if (fingertipAnchors.has(hash.slice(1))) {
        window.location.replace("/products/fingertip-pulse-oximeter" + search + hash);
      }
    }
    followBookmark();
    window.addEventListener("hashchange", followBookmark);
    return () => window.removeEventListener("hashchange", followBookmark);
  }, []);

  return null;
}
