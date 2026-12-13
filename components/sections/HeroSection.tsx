import Image from "next/image";
import { OfficialCtaButton } from "@/components/ui/OfficialCtaButton";
import type { Locale, ScreenshotAsset, SiteContent } from "@/lib/content/types";
import {
  HeroLogoTitle,
  HeroLogoZoom,
  HeroPhoneFrame,
  HeroStickyRunway,
  HeroTextColumn,
} from "./HeroMotion";

interface HeroSectionProps {
  locale: Locale;
  content: SiteContent;
  featuredScreenshot?: ScreenshotAsset;
  darkScreenshot?: ScreenshotAsset;
  latestVersion?: string | null;
}

export function HeroSection({
  locale,
  content,
  featuredScreenshot,
  darkScreenshot,
  latestVersion,
}: HeroSectionProps) {
  const { profile, home } = content;
  const resolvedVersion =
    latestVersion ??
    (profile.latestVersion ? `v${profile.latestVersion}` : null);

  return (
    <HeroStickyRunway>
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <HeroTextColumn>
          <div className="flex items-center gap-4">
            <HeroLogoZoom>
              <Image
                src={profile.iconPath}
                alt={profile.name}
                width={560}
                height={560}
                className="h-140 w-140 rounded-[160px] border-10 border-border"
                priority
              />
            </HeroLogoZoom>
            <HeroLogoTitle>
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                {profile.name}
              </h1>
            </HeroLogoTitle>
          </div>

          <p className="mt-5 max-w-2xl text-xl font-medium leading-snug text-foreground sm:text-2xl">
            {profile.tagline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {profile.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <OfficialCtaButton href={`/${locale}/download`} variant="primary">
              {home.primaryCta}
            </OfficialCtaButton>
            <OfficialCtaButton href={`/${locale}/features`} variant="secondary">
              {home.secondaryCta}
            </OfficialCtaButton>
          </div>

          <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-4 text-xs text-muted">
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Platform</dt>
              <dd className="font-medium text-foreground">
                {profile.minAndroidVersion}
              </dd>
            </div>
            <div className="flex items-center gap-1.5">
              <dt className="sr-only">Architecture</dt>
              <dd>{profile.architecture}</dd>
            </div>
            {resolvedVersion ? (
              <div className="flex items-center gap-1.5">
                <dt className="sr-only">Version</dt>
                <dd>{resolvedVersion}</dd>
              </div>
            ) : null}
          </dl>
        </HeroTextColumn>

        {featuredScreenshot ? (
          <HeroPhoneFrame>
            <div className="relative p-3">
              {/* Sudut vektor geometris khas kotak deteksi tepi ScanSaku */}
              <svg
                aria-hidden="true"
                viewBox="0 0 264 560"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full text-brand"
              >
                <path
                  d="M2 20V8a6 6 0 0 1 6-6h12M244 2h12a6 6 0 0 1 6 6v12M2 540v12a6 6 0 0 0 6 6h12M262 540v12a6 6 0 0 1-6 6h-12"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              <div className="w-full max-w-60 overflow-hidden rounded-[2rem] border border-border bg-surface-elevated p-2">
                <Image
                  src={featuredScreenshot.src}
                  alt={featuredScreenshot.alt}
                  width={featuredScreenshot.width}
                  height={featuredScreenshot.height}
                  className={
                    darkScreenshot
                      ? "theme-light-only h-auto w-full rounded-[1.5rem]"
                      : "h-auto w-full rounded-[1.5rem]"
                  }
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 768px) 240px, 240px"
                />
                {darkScreenshot ? (
                  <Image
                    src={darkScreenshot.src}
                    alt={darkScreenshot.alt}
                    width={darkScreenshot.width}
                    height={darkScreenshot.height}
                    className="theme-dark-only h-auto w-full rounded-[1.5rem]"
                    sizes="(max-width: 768px) 240px, 240px"
                  />
                ) : null}
              </div>
            </div>
          </HeroPhoneFrame>
        ) : null}
      </div>
    </HeroStickyRunway>
  );
}
