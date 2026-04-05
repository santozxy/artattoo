"use client";

import type { CatalogPromotionPreview } from "@/components/catalog/promotions";
import type { CatalogSettings } from "@/domains/catalog/types";
import type { Review } from "@/domains/reviews/types";
import type { UserBySlugStudio } from "@/domains/user/types";
import { useMemo } from "react";
import { AboutSection } from "./sections/about";
import { CtaSection } from "./sections/cta";
import { GallerySection } from "./sections/gallery";
import { HeroSection } from "./sections/hero";
import { LocationSection } from "./sections/location";
import { PromotionsSection } from "./sections/promotions";
import { ReviewsSection } from "./sections/reviews";
import { ServicesSection } from "./sections/services";
import { WhatsappButton } from "./whatsapp-button";
import { LandingFooter } from "./footer";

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
  const sortedSections = useMemo(
    () =>
      [...settings.sections]
        .filter((s) => s.enabled)
        .sort((a, b) => a.order - b.order),
    [settings.sections]
  );

  const reviewsAverage = useMemo(() => {
    if (!reviews.length) return null;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  }, [reviews]);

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
        return (
          <GallerySection
            key="gallery"
            images={settings.workImages}
            gallerySettings={settings.gallery}
          />
        );
      case "promotions":
        return promotions.length > 0 ? (
          <PromotionsSection key="promotions" promotions={promotions} />
        ) : null;
      case "reviews":
        return reviews.length > 0 ? (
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
        return settings.cta.enabled ? (
          <CtaSection
            key="cta"
            ctaSettings={settings.cta}
            slug={owner.studio.slug}
            whatsappPhone={whatsappPhone}
          />
        ) : null;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="space-y-12 sm:space-y-16">
          {sortedSections.map((section) => renderSection(section.id))}
        </div>

        <LandingFooter
          showPoweredBy={settings.appearance.showPoweredBy}
          socialLinks={settings.socialLinks}
        />
      </div>

      {settings.cta.showWhatsapp && whatsappPhone && (
        <WhatsappButton phone={whatsappPhone} />
      )}
    </>
  );
}
