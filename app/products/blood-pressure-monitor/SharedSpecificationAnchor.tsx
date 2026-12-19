"use client";

import { useEffect } from "react";

// Preserve previously published model links above the shared specification tables.
export function SharedSpecificationAnchor() {
  useEffect(() => {
    function showCuffOptions() {
      if (window.location.hash !== "#cuff-options") return;
      const faq = document.getElementById("cuff-options")?.closest("details");
      if (!faq) return;
      faq.open = true;
      faq.scrollIntoView({ block: "center" });
    }
    showCuffOptions();
    window.addEventListener("hashchange", showCuffOptions);
    return () => window.removeEventListener("hashchange", showCuffOptions);
  }, []);

  return (
    <>
      {["spec-yp7101-upper-arm-bp", "spec-yp7201-upper-arm-bp", "spec-yp7202-upper-arm-bp"].map((id) => (
        <span key={id} id={id} className="block scroll-mt-28" />
      ))}
    </>
  );
}
