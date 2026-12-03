import Image from "next/image";

import { ExploreSection } from "@/components/christmas/explore-section";
import { FeatureBanners } from "@/components/christmas/feature-banners";
import { HomeHero } from "@/components/christmas/home-hero";
import { NewsletterSignup } from "@/components/christmas/newsletter-signup";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ExploreSection />
      <FeatureBanners />

      <section aria-label="Newsletter" className="relative pt-2">
        <div className="relative z-10 px-4 sm:px-6">
          <NewsletterSignup />
        </div>
        {/* Snowy village along the bottom of the page. */}
        <Image
          src="/images/home/village.webp"
          alt=""
          width={1024}
          height={54}
          sizes="100vw"
          className="-mt-6 h-20 w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_45%)] sm:h-28"
        />
      </section>
    </>
  );
}
