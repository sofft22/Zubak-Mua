import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { IntroStory } from "@/components/IntroStory";
import { ServicesPreview } from "@/components/ServicesPreview";
import { Gallery } from "@/components/Gallery";
import { RecentReviews } from "@/components/RecentReviews";
import { FAQ } from "@/components/FAQ";
import { HomeClient } from "@/components/HomeClient";

export default async function HomePage() {
  // Bypassing server fetch for Cloudflare memory limits
  const featuredProducts: any[] = [];

  return (
    <main 
      style={{ 
        margin: 0, 
        padding: 0, 
        width: '100%', 
        overflowX: 'hidden', 
        backgroundColor: 'var(--background)' // Updated to warm khaki cream
      }}
    >
      {/* 1. HERO */}
      <Hero />

      {/* 2. TRUST STRIP (Our Signature Approach) */}
      <TrustStrip />

      <div className="flex flex-col">
        {/* 3. ABOUT / INTRO STORY */}
        <IntroStory />

        {/* 4. SERVICES PREVIEW */}
        <ServicesPreview />

        {/* 5. GALLERY */}
        <Gallery />

        {/* 6. FEATURED PRODUCTS (Shop, if you still want to sell hair/products) */}
        <HomeClient featuredProducts={featuredProducts} />

        {/* 7. TESTIMONIALS / REVIEWS */}
        <RecentReviews />

        {/* 8. FAQ */}
        <FAQ />
      </div>
    </main>
  );
}
