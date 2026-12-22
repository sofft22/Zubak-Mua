import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { VideoStrip } from "@/components/VideoStrip";
import { Gallery } from "@/components/Gallery";
import { IntroStory } from "@/components/IntroStory";
import { RecentReviews } from "@/components/RecentReviews";
import { FAQ } from "@/components/FAQ";
import { ServicesPreview } from "@/components/ServicesPreview"; // Final CTA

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
        <Gallery />
        <IntroStory />
        <RecentReviews />
        <FAQ />
        <ServicesPreview />
      </div>
    </main>
  );
}
