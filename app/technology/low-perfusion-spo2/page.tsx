import type { Metadata } from "next";
import { siteUrl } from "@/data/siteUrl";
import { WeakSignal } from "../SignalIllustrations";
import { TechnologyTopic, type TopicContent } from "../TechnologyTopic";

const topic: TopicContent = {
  path: "/technology/low-perfusion-spo2",
  title: "PI 0.1% Low-Perfusion",
  description: "Learn what a perfusion index of 0.1% means and what to check when evaluating a pulse oximeter for low-perfusion conditions.",
  intro: "When a finger is cold, the pulse signal can be weak. Low perfusion is one of the conditions we focus on with PulseMatrix™.",
  diagram: <WeakSignal />,
  caption: "Illustration of a weak pulse against background noise.",
  focus: {
    title: "What Does PI 0.1% Mean?",
    text: "PI stands for perfusion index. A PI of 0.1% describes a weak pulse signal. SpO₂ accuracy is a separate specification.",
    note: "If your project requires PI 0.1%, ask whether the model you’re considering has been tested at that level.",
  },
  relatedTopics: [
    { label: "Motion Conditions", href: "/technology/motion-artifact-rejection" },
    { label: "SpO₂ Performance Across Diverse Skin Pigmentation", href: "/technology/skin-tone-fairness" },
  ],
  inquiry: {
    label: "Discuss Low Perfusion",
    href: "/contact?product=pulse-oximeter&request=low-perfusion#project-inquiry",
  },
};

const title = "Low Perfusion in Pulse Oximeters – PI 0.1% | YimiLife";
const url = siteUrl(topic.path);

export const metadata: Metadata = {
  title,
  description: topic.description,
  alternates: { canonical: url },
  openGraph: { title, description: topic.description, url, siteName: "YimiLife", type: "website" },
};

export default function LowPerfusionPage() {
  return <TechnologyTopic topic={topic} />;
}
