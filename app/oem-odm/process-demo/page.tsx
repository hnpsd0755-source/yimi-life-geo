import { permanentRedirect } from "next/navigation";
import { expandedProjectWorkflowHref } from "@/data/oemWorkflowNavigation";

export default function OemOdmProcessDemoPage() {
  permanentRedirect(expandedProjectWorkflowHref);
}
