import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { IntroStory } from "@/components/IntroStory";
import { Gallery } from "@/components/Gallery";
import { ServicesPreview } from "@/components/ServicesPreview"; // Booking CTA
import { RecentReviews } from "@/components/RecentReviews";
import { HomeClient } from "@/components/HomeClient";
import { FAQ } from "@/components/FAQ";

export default async function HomePage() {
  const featuredProducts: any[] = [];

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
      {/* 1. HERO */}
      <Hero />

      {/* 2. TRUST STRIP */}
      <TrustStrip />

      <div className="flex flex-col">
        {/* 3. ABOUT / INTRO STORY — right after trust strip */}
        <IntroStory />

        {/* 4. GALLERY */}
        <Gallery />

        {/* 5. BOOKING CTA */}
        <ServicesPreview />

        {/* 6. REVIEWS */}
        <RecentReviews />

        {/* 7. FEATURED PRODUCTS / SHOP */}
        <HomeClient featuredProducts={featuredProducts} />

        {/* 8. FAQ */}
        <FAQ />
      </div>
    </main>
  );
}
