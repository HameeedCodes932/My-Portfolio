import type { Metadata } from "next";
import MarketingSection from "@/components/sections/MarketingSection";

export const metadata: Metadata = {
  title: "Selected Works / Marketing Portfolio — Fazal Hameed",
  description:
    "Digital marketing, social media content, and campaign work by Fazal Hameed, Marketing Executive at Triply.",
};

export default function Page() {
  return <MarketingSection />;
}
