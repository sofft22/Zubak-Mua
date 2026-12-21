import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { Gallery } from "@/components/Gallery";
import { ServicesPreview } from "@/components/ServicesPreview"; // Now acts as Booking CTA
import { IntroStory } from "@/components/IntroStory";
import { RecentReviews } from "@/components/RecentReviews";
import { HomeClient } from "@/components/HomeClient";
import { FAQ } from "@/components/FAQ";

export default async function HomePage() {
  // Bypassing server fetch for Cloudflare memory limits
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
        {/* 3. GALLERY FIRST — visual proof */}
        <Gallery />

        {/* 4. BOOKING CTA (written inside ServicesPreview, no new file) */}
        <ServicesPreview />

        {/* 5. INTRO STORY / MEET THE ARTIST */}
        <IntroStory />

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
