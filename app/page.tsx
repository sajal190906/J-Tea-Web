import type { Metadata } from "next";
import "@/components/landing/landing.css";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { HeroSection } from "@/components/landing/HeroSection";
import { InstallStepsStrip } from "@/components/landing/InstallStepsStrip";
import { PrivacySafetyStrip } from "@/components/landing/PrivacySafetyStrip";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureShowcase />
      <PrivacySafetyStrip />
      <InstallStepsStrip />
    </>
  );
}
