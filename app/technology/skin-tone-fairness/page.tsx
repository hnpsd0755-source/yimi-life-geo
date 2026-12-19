import type { Metadata } from "next";
import { siteUrl } from "@/data/siteUrl";
import { OpticalPaths } from "../SignalIllustrations";
import { TechnologyTopic, type TopicContent } from "../TechnologyTopic";

const topic: TopicContent = {
  path: "/technology/skin-tone-fairness",
  title: "SpO₂ Performance Across Diverse Skin Pigmentation",
  description: "Learn what to ask about pulse oximeter evaluations across different skin tones and whether the available evidence covers your intended users.",
  intro: "Skin pigmentation can affect the light that reaches the sensor. This matters when choosing a pulse oximeter for people with different skin tones.",
  diagram: <OpticalPaths />,
  caption: "Illustration of light paths through skin with different levels of pigmentation.",
  focus: {
    title: "Does the Evidence Cover Your Users?",
    text: "An overall accuracy figure alone cannot tell you how a device performed for people with different skin tones.",
    note: "For the model you’re considering, ask whether the evaluation included your intended users and whether results are available by skin tone.",
  },
  relatedTopics: [
    { label: "PI 0.1% Low-Perfusion", href: "/technology/low-perfusion-spo2" },
    { label: "Motion Conditions", href: "/technology/motion-artifact-rejection" },
  ],
  inquiry: {
    label: "Ask About Your Model",
    href: "/contact?product=pulse-oximeter&request=skin-pigmentation#project-inquiry",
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

export default function SkinPigmentationPage() {
  return <TechnologyTopic topic={topic} />;
}
