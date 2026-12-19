import type { Metadata } from "next";
import { siteUrl } from "@/data/siteUrl";
import { MotionSignal } from "../SignalIllustrations";
import { TechnologyTopic, type TopicContent } from "../TechnologyTopic";

const topic: TopicContent = {
  path: "/technology/motion-artifact-rejection",
  title: "Pulse Oximeter Performance Under Motion Conditions",
  description: "Explore how finger movement can affect pulse oximeter readings and what to consider when evaluating performance under motion conditions.",
  intro: "A finger can shift inside the clip during a reading. The resulting change in the signal can make the pulse harder to distinguish.",
  diagram: <MotionSignal />,
  caption: "The orange line illustrates how movement can distort the pulse waveform.",
  focus: {
    title: "What Kind of Movement Matters?",
    text: "A brief change in finger position is different from a repeated tremor. A test covering one may tell you little about the other.",
    note: "Tell us what movement you expect during use. We can check what information is available for your model.",
  },
  relatedTopics: [
    { label: "PI 0.1% Low-Perfusion", href: "/technology/low-perfusion-spo2" },
    { label: "SpO₂ Performance Across Diverse Skin Pigmentation", href: "/technology/skin-tone-fairness" },
  ],
  inquiry: {
    label: "Discuss Motion Conditions",
    href: "/contact?product=pulse-oximeter&request=motion-conditions#project-inquiry",
  },
};

const title = `${topic.title} | YimiLife`;
const url = siteUrl(topic.path);

export const metadata: Metadata = {
  title,
  description: topic.description,
  alternates: { canonical: url },
  openGraph: { title, description: topic.description, url, siteName: "YimiLife", type: "website" },
};

export default function MotionConditionsPage() {
  return <TechnologyTopic topic={topic} />;
}
