"use client";

import { useEffect } from "react";

export function SharedSpecificationAnchor() {
  useEffect(() => {
    function revealSpecification() {
      const specification = document.getElementById("bp-specification");
      const target = document.getElementById(window.location.hash.slice(1));
      const disclosure = specification?.closest("details");
      if (!target || !specification?.contains(target) || !disclosure || disclosure.open) return;

      disclosure.open = true;
      target.scrollIntoView({ block: "start" });
    }

    revealSpecification();
    window.addEventListener("hashchange", revealSpecification);
    return () => window.removeEventListener("hashchange", revealSpecification);
  }, []);

  return null;
}
