// Definisi tipe domain berdasarkan data-model.md

export type Locale = "id" | "en";

export type FeatureCategoryId = "scan" | "edit" | "share" | "organize";

export type GuideGroup = "install" | "usage";

export type FaqCategory = "install" | "usage" | "privacy" | "troubleshooting";

export type PageKey =
  | "home"
  | "features"
  | "screenshots"
  | "about"
  | "howToUse"
  | "updates"
  | "download"
  | "contact"
  | "privacy";

export interface ApplicationProfile {
  name: "ScanSaku";
  tagline: string;
  description: string;
  iconPath: string;
  minAndroidVersion: string;
  architecture: string;
  techStack: string[];
  licenseName: string;
  licenseSummary: string[];
  repoUrl: string;
  releasesUrl: string;
  latestApkUrl: string;
  issuesUrl: string;
  supportEmail: string;
  donationUrl?: string;
  latestVersion: string | null;
  apkSizeLabel: string | null;
}

export interface FeatureItem {
  id: string;
  title: string;
  benefit: string;
  screenshotId: string | null;
}

export interface FeatureCategory {
  id: FeatureCategoryId;
  title: string;
  summary: string;
  items: FeatureItem[];
}

export interface ScreenshotAsset {
  id: string;
  src: string;
  alt: string;
  title: string;
  description: string;
  width: number;
  height: number;
  order: number;
}

export interface ReleaseNote {
  version: string;
  releaseDate: string;
  summary: string;
  added: string[];
  fixed: string[];
  improved: string[];
  releaseUrl: string;
  apkSizeLabel: string | null;
}

export interface GuideStep {
  stepNumber: number;
  group: GuideGroup;
  title: string;
  instruction: string;
  tip: string | null;
}

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export interface PrivacySection {
  id: string;
  title: string;
  points: string[];
}

export interface UseCaseGuide {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  directAnswer: string;
  highlights: string[];
  steps: { title: string; detail: string }[];
  screenshotIds: string[];
  faqIds: string[];
}

export interface ScanWorkflowStage {
  id: string;
  stepNumber: 1 | 2 | 3 | 4;
  tabLabel: string;
  title: string;
  description: string;
  highlights: string[];
  screenshotId: string;
}

export interface NavigationItem {
  key: PageKey;
  label: string;
  href: string;
}

export interface SiteContent {
  locale: Locale;
  profile: ApplicationProfile;
  nav: NavigationItem[];
  pages: Record<
    PageKey,
    {
      title: string;
      description: string;
      heading: string;
      subheading: string;
    }
  >;
  home: {
    primaryCta: string;
    secondaryCta: string;
    highlightsTitle: string;
    highlightsSubtitle: string;
    privacyBannerTitle: string;
    privacyBannerPoints: string[];
    screenshotsPreviewTitle: string;
    screenshotsPreviewCta: string;
    workflowTitle: string;
    workflowSubtitle: string;
    workflowViewScreenshotLabel: string;
    workflowStages: ScanWorkflowStage[];
  };
  featuresPage: {
    viewScreenshotLabel: string;
  };
  screenshotsPage: {
    emptyMessage: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  };
  aboutPage: {
    purposeTitle: string;
    purposeParagraphs: string[];
    specsTitle: string;
    techStackLabel: string;
    platformLabel: string;
    architectureLabel: string;
    licenseLabel: string;
    repoLabel: string;
    buildFromSourceTitle: string;
    buildFromSourceNote: string;
  };
  howToUsePage: {
    installTitle: string;
    usageTitle: string;
    faqTitle: string;
    faqCategories: Record<FaqCategory, string>;
  };
  updatesPage: {
    emptyMessage: string;
    addedLabel: string;
    fixedLabel: string;
    improvedLabel: string;
    viewReleaseLabel: string;
  };
  downloadPage: {
    downloadButtonLabel: string;
    allReleasesLabel: string;
    versionLabel: string;
    versionFallback: string;
    sizeLabel: string;
    sizeFallback: string;
    requirementsTitle: string;
    securityTitle: string;
    securityPoints: string[];
    installTitle: string;
    qrTitle: string;
    qrDescription: string;
  };
  contactPage: {
    channelsTitle: string;
    emailLabel: string;
    issuesLabel: string;
    issuesDescription: string;
    supportTitle: string;
    supportDescription: string;
    supportButtonLabel: string;
    formTitle: string;
    formNote: string;
    quickFaqTitle: string;
    formLabels: {
      name: string;
      email: string;
      category: string;
      categories: {
        question: string;
        suggestion: string;
        bug: string;
      };
      subject: string;
      message: string;
      submitEmail: string;
      submitIssue: string;
    };
  };
  privacyPage: {
    lastUpdatedLabel: string;
    lastUpdatedDate: string;
    summaryCallout: string;
  };
  footer: {
    tagline: string;
    linksTitle: string;
    officialTitle: string;
    copyright: string;
  };
  features: FeatureCategory[];
  screenshots: ScreenshotAsset[];
  releases: ReleaseNote[];
  guides: GuideStep[];
  faqs: FaqItem[];
  privacySections: PrivacySection[];
}
