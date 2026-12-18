import { Hero } from "@/components/home/Hero";
import { WhyXpeng } from "@/components/home/WhyXpeng";
import { ModelFinder } from "@/components/home/ModelFinder";
import { FeaturedModelShowcase } from "@/components/home/FeaturedModelShowcase";
import { LifestyleSection } from "@/components/home/LifestyleSection";
import { AssemblyStory } from "@/components/home/AssemblyStory";
import { TestDrivePreview } from "@/components/home/TestDrivePreview";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Electric cars in Ghana",
  description:
    "Quiet power. Long range. Explore XPENG electric cars and book a test drive in Ghana.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ModelFinder />
      <WhyXpeng />
      <FeaturedModelShowcase />
      <LifestyleSection />
      <AssemblyStory />
      <TestDrivePreview />
    </>
  );
}
