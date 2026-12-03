"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import { expandedProjectWorkflowHref, projectWorkflowExpandParam, projectWorkflowId } from "@/data/oemWorkflowNavigation";

function setProjectWorkflowOpen(open: boolean) {
  const workflow = document.getElementById(projectWorkflowId);
  if (!(workflow instanceof HTMLDetailsElement)) return;

  workflow.open = open;
  if (open) {
    requestAnimationFrame(() => {
      if (!workflow.isConnected || !workflow.open) return;
      workflow.querySelector("summary")?.focus({ preventScroll: true });
      workflow.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
}

function ProjectWorkflowArrival() {
  const shouldExpand = useSearchParams().get(projectWorkflowExpandParam) === projectWorkflowId;

  useEffect(() => {
    setProjectWorkflowOpen(shouldExpand);
  }, [shouldExpand]);

  return null;
}

export function ProjectWorkflowLink() {
  return (
    <>
      <Suspense fallback={null}>
        <ProjectWorkflowArrival />
      </Suspense>
      <Link
        href={expandedProjectWorkflowHref}
        scroll={false}
        className="inline-flex min-h-11 items-center text-sm font-semibold text-brand-800 underline underline-offset-4 hover:text-brand-950"
        onNavigate={() => setProjectWorkflowOpen(true)}
      >
        How customization works
      </Link>
    </>
  );
}
