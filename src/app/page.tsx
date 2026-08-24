import { Hero } from "@/components/Hero";
import { CollectionsStrip } from "@/components/CollectionsStrip";
import { LoomZoomCatalog } from "@/components/LoomZoomCatalog";
import { StorySection } from "@/components/StorySection";
import { QuietReach } from "@/components/QuietReach";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CollectionsStrip />
      <LoomZoomCatalog />
      <StorySection />
      <QuietReach />
    </>
  );
}
