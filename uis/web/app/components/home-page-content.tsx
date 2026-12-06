import { PageIntro } from "@shared/ui/page-intro";
import { SectionIntro } from "@shared/ui/section-intro";
import { FeatureCard } from "@shared/ui/feature-card";
import { CarouselSection } from "@shared/ui/carousel-section";
import { SettingsIcon, PenIcon } from "@shared/icons";
import type { HomePageContentDict } from "@shared/types/content";
import type { Locale } from "../i18n";

type HomePageContentProps = {
  dict: HomePageContentDict;
  locale?: Locale;
};

export function HomePageContent({ dict, locale = "en" }: HomePageContentProps) {
  return (
    <main id="top">
      {/* ── Hero Section ── */}
      <PageIntro
        ctaSecondaryHref={`/${locale}/projects`}
        ctaPrimaryHref={`/${locale}/commissions`}
        content={{
          tag: dict.heroTag,
          title: dict.heroTitle,
          body: dict.heroBody,
          ctaSecondary: dict.ctaSecondary,
          ctaPrimary: dict.ctaPrimary,
        }}
      />

      {/* ── Gallery Carousel ── */}
      <CarouselSection
        slides={dict.gallery.slides}
        autoPlayInterval={5000}
      />

      {/* ── Services & Commissions Overview ── */}
      <section className="py-8 md:py-12 px-4 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <SectionIntro
            title={dict.servicesOverviewTitle}
            body={dict.servicesOverviewBody}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <FeatureCard
              content={{
                title: dict.servicesCardTitle,
                body: dict.servicesCardBody,
                cta: dict.servicesCardCta,
                href: dict.servicesCardHref,
              }}
              icon={<SettingsIcon />}
            />
            <FeatureCard
              content={{
                title: dict.commissionsCardTitle,
                body: dict.commissionsCardBody,
                cta: dict.commissionsCardCta,
                href: dict.commissionsCardHref,
              }}
              icon={<PenIcon />}
            />
          </div>
        </div>
      </section>
    </main>
  );
}