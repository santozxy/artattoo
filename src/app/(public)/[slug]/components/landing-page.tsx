"use client";

import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import PoweredBy from "@/components/ui/powered-by";
import type { CatalogSettings } from "@/domains/catalog/types";
import type { Review } from "@/domains/reviews/types";
import type { UserBySlugStudio } from "@/domains/user/types";
import { WhatsappButton } from "@/components/ui/whatsapp-button";
import { LandingFooter } from "./footer";
import { AboutSection } from "./sections/about";
import { CtaSection } from "./sections/cta";
import { GallerySection } from "./sections/gallery";
import { HeroSection } from "./sections/hero";
import { LocationSection } from "./sections/location";
import { PromotionsSection } from "./sections/promotions";
import { ReviewsSection } from "./sections/reviews";
import { ServicesSection } from "./sections/services";

interface LandingPageProps {
  owner: UserBySlugStudio;
  settings: CatalogSettings;
  promotions: CatalogPromotionPreview[];
  reviews: Review[];
  address: string;
}

export function LandingPage({
  owner,
  settings,
  promotions,
  reviews,
  address,
}: LandingPageProps) {
  const reviewsAverage = (() => {
    if (!reviews.length) return null;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  })();

  const whatsappPhone = (owner.studio.phone || owner.phone)?.replace(/\D/g, "");

  const renderSection = (sectionId: string) => {
    switch (sectionId) {
      case "hero":
        return (
          <HeroSection
            key="hero"
            owner={owner}
            settings={settings}
            reviewsAverage={reviewsAverage}
            reviewsCount={reviews.length}
          />
        );
      case "about":
        return <AboutSection key="about" owner={owner} />;
      case "services":
        return (
          <ServicesSection
            key="services"
            services={owner.services}
            slug={owner.studio.slug}
          />
        );
      case "gallery":
        return settings.appearance.showGallery ? (
          <GallerySection
            key="gallery"
            images={settings.workImages}
            gallerySettings={settings.gallery}
          />
        ) : null;
      case "promotions":
        return promotions.length > 0 ? (
          <PromotionsSection key="promotions" promotions={promotions} />
        ) : null;
      case "reviews":
        return settings.appearance.showReviews && reviews.length > 0 ? (
          <ReviewsSection key="reviews" reviews={reviews} />
        ) : null;
      case "location":
        return (
          <LocationSection
            key="location"
            studioName={owner.studio.name}
            address={address}
          />
        );
      case "cta":
        return (
          <CtaSection
            key="cta"
            slug={owner.studio.slug}
            whatsappPhone={whatsappPhone}
          />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="relative pb-6">
        <PoweredBy />
        <div className="space-y-12">
          {[
            "hero",
            "about",
            "services",
            "gallery",
            "promotions",
            "reviews",
            "location",
            "cta",
          ].map((sectionId) => {
            const sectionContent = renderSection(sectionId);

            if (!sectionContent) {
              return null;
            }

            if (sectionId === "hero") {
              return <div key={sectionId}>{sectionContent}</div>;
            }

            return (
              <div
                key={sectionId}
                className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"
              >
                {sectionContent}
              </div>
            );
          })}
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <LandingFooter socialLinks={owner.socialLinks} />
        </div>
      </div>

      {whatsappPhone && (
        <WhatsappButton
          phone={whatsappPhone}
          message={
            `Olá ${owner.studio.name} 👋, vi sua página no Artattoo e gostaria de mais informações. Você pode me ajudar?`
          }
        />
      )}
    </>
  );
}
