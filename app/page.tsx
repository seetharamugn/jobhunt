import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Bento } from "@/components/sections/Bento";
import { Faq } from "@/components/sections/Faq";
import { FeaturedRoles } from "@/components/sections/FeaturedRoles";
import { Hero } from "@/components/sections/Hero";
import { InfoBlocks } from "@/components/sections/InfoBlocks";
import { Marquee } from "@/components/sections/Marquee";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { Resources } from "@/components/sections/Resources";
import { Testimonial } from "@/components/sections/Testimonial";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      {/* Everything below scrolls up over the sticky hero. */}
      <main className="bg-surface relative z-10">
        <InfoBlocks />
        <Bento />
        <FeaturedRoles />
        <Testimonial />
        <ProductPreview />
        <Resources />
        <Faq />
        <Marquee />
      </main>
      <Footer />
    </>
  );
}
