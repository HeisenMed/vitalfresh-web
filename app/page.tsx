import { Hero } from "@/components/sections/Hero";
import { CategoryGrid } from "@/components/sections/CategoryGrid";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { SocialProof } from "@/components/sections/SocialProof";
import { WhyVitaFresh } from "@/components/sections/WhyVitaFresh";
import { Newsletter } from "@/components/sections/Newsletter";
import { fetchCollections, fetchFeaturedProducts } from "@/lib/commerce/data";

export default async function HomePage() {
  const [collections, featured] = await Promise.all([
    fetchCollections(),
    fetchFeaturedProducts(8),
  ]);

  return (
    <main>
      <Hero />
      <CategoryGrid collections={collections} />
      <FeaturedProducts products={featured} />
      <SocialProof />
      <WhyVitaFresh />
      <Newsletter />
    </main>
  );
}
