import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { VideoStrip } from "@/components/VideoStrip";
import { ServicesPreview } from "@/components/ServicesPreview"; // Editorial Split CTA
import { Gallery } from "@/components/Gallery";
import { IntroStory } from "@/components/IntroStory";
import { RecentReviews } from "@/components/RecentReviews";
import { FAQ } from "@/components/FAQ";

export default async function HomePage() {
  return (
    <main
      style={{
        margin: 0,
        padding: 0,
        width: "100%",
        overflowX: "hidden",
        backgroundColor: "var(--background)",
      }}
    >
      <Hero />
      <TrustStrip />

      <div className="flex flex-col">
        <VideoStrip />
        <ServicesPreview />
        <Gallery />
        <IntroStory />
        <RecentReviews />
        <FAQ />
      </div>
    </main>
  );
}
