"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, type ReactNode } from "react";
import { projectWorkflowExpandParam, projectWorkflowId } from "@/data/oemWorkflowNavigation";

// Existing links from the case directory and product pages use scroll={false}.
function ProjectWorkflowArrival() {
  const fromLegacyLink = useSearchParams().get(projectWorkflowExpandParam) === projectWorkflowId;

  useEffect(() => {
    if (!fromLegacyLink || (location.hash && location.hash !== `#${projectWorkflowId}`)) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(projectWorkflowId)?.scrollIntoView({ block: "start", behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [fromLegacyLink]);

  return null;
}

export function ProjectWorkflowLink({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={null}>
        <ProjectWorkflowArrival />
      </Suspense>
      <a href={`#${projectWorkflowId}`} className="flex min-h-11 items-center justify-between gap-3 hover:text-brand-950">
        {children}
      </a>
    </>
  );
}
