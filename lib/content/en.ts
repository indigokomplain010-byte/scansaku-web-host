import type { SiteContent } from "./types";
import { enScreenshots } from "./screenshots-en";
import { OFFICIAL_SITE_CONFIG } from "./site-config";

export const enContent: SiteContent = {
  locale: "en",
  profile: {
    name: OFFICIAL_SITE_CONFIG.appName,
    tagline:
      "Document scanner for Android. Free, no ads, no account, and works completely offline.",
    description:
      "Turn photos of paper or cards into PDF, Word, JPG, or PNG. Auto edge detection runs offline on your phone without internet permission.",
    iconPath: OFFICIAL_SITE_CONFIG.iconPath,
    minAndroidVersion: OFFICIAL_SITE_CONFIG.minAndroidVersion,
    architecture: OFFICIAL_SITE_CONFIG.architecture,
    techStack: [...OFFICIAL_SITE_CONFIG.techStack],
    licenseName: OFFICIAL_SITE_CONFIG.licenseName,
    licenseSummary: [
      "Free to use, copy, modify, fix, and share for noncommercial purposes.",
      "Cannot be sold or bundled with advertisements.",
      "Modified versions that are redistributed must use a different name and logo so they are not mistaken for official ScanSaku.",
    ],
    repoUrl: OFFICIAL_SITE_CONFIG.repoUrl,
    releasesUrl: OFFICIAL_SITE_CONFIG.releasesUrl,
    latestApkUrl: OFFICIAL_SITE_CONFIG.latestApkUrl,
    issuesUrl: OFFICIAL_SITE_CONFIG.issuesUrl,
    supportEmail: OFFICIAL_SITE_CONFIG.supportEmail,
    donationUrl: OFFICIAL_SITE_CONFIG.donationUrl,
    latestVersion: OFFICIAL_SITE_CONFIG.latestVersion,
    apkSizeLabel: OFFICIAL_SITE_CONFIG.apkSizeLabel,
  },
  nav: [
    { key: "home", label: "Home", href: "/en" },
    { key: "features", label: "Features", href: "/en/features" },
    { key: "screenshots", label: "Screenshots", href: "/en/screenshots" },
    { key: "howToUse", label: "How to Use", href: "/en/how-to-use" },
    { key: "updates", label: "Updates", href: "/en/updates" },
    { key: "about", label: "About", href: "/en/about" },
    { key: "contact", label: "Contact", href: "/en/contact" },
    { key: "privacy", label: "Privacy", href: "/en/privacy" },
    { key: "download", label: "Download APK", href: "/en/download" },
  ],
  pages: {
    home: {
      title: "ScanSaku: Free Offline Android Document Scanner",
      description:
        "Free Android document scanner with no ads, no account, and no internet permission. Export to PDF, Word, JPG, or PNG.",
      heading: "ScanSaku",
      subheading:
        "Document scanner for Android. Free, no ads, no account, and works offline.",
    },
    features: {
      title: "App Features",
      description:
        "Complete list of scanning, editing, sharing, and organization features in the ScanSaku Android app.",
      heading: "ScanSaku Features",
      subheading:
        "Scan paper or cards, refine pages, and export documents offline.",
    },
    screenshots: {
      title: "Official Screenshots",
      description:
        "Real screenshots of the ScanSaku Android app: light & dark home screen, edge detection camera, filters, and export options.",
      heading: "Real App Screenshots",
      subheading: "Actual ScanSaku screens from capture to export.",
    },
    about: {
      title: "About",
      description:
        "Purpose, Android 10+ 64-bit compatibility, Kotlin & Jetpack Compose stack, and PolyForm Noncommercial 1.0.0 license.",
      heading: "About ScanSaku",
      subheading: "Offline Android document scanner with no servers and no ads.",
    },
    howToUse: {
      title: "How to Use, FAQ & Troubleshooting",
      description:
        "Step-by-step APK installation guide, 4-step scanning workflow, and frequently asked questions.",
      heading: "How to Use & FAQ",
      subheading: "APK installation, scanning steps, and common answers.",
    },
    updates: {
      title: "App Updates",
      description:
        "Official release history, new features, bug fixes, and performance improvements for ScanSaku.",
      heading: "App Updates",
      subheading: "Official release notes from the ScanSaku GitHub repository.",
    },
    download: {
      title: "Download Official APK for Android",
      description:
        "Download the official ScanSaku APK from GitHub Releases. Requires Android 10+ 64-bit (arm64). No ads and no internet permission.",
      heading: "Download ScanSaku for Android",
      subheading: "Download the official APK directly from GitHub Releases.",
    },
    contact: {
      title: "Contact & Support",
      description:
        "Reach out via official support email, report bugs on GitHub Issues, or browse quick help.",
      heading: "Contact & Support",
      subheading: "Report bugs or send suggestions via official channels.",
    },
    privacy: {
      title: "Privacy Policy",
      description:
        "ScanSaku requests no internet permission, requires no account, and uses no trackers. Documents remain stored locally on your device.",
      heading: "Privacy Policy",
      subheading: "Clear details on permissions and local storage in ScanSaku.",
    },
  },
  home: {
    primaryCta: "Download Official APK",
    secondaryCta: "Explore Features",
    highlightsTitle: "Core Capabilities",
    highlightsSubtitle:
      "Scan, edit, share, and organize documents directly on your phone.",
    privacyBannerTitle: "Everything Stays on Your Phone",
    privacyBannerPoints: [
      "No internet permission. Photos never leave your phone unless you share them.",
      "Only camera permission is requested.",
      "No account, no server, no trackers, and no ads.",
    ],
    screenshotsPreviewTitle: "Real App Interface",
    screenshotsPreviewCta: "View All 10 Screenshots",
    workflowTitle: "How ScanSaku Works",
    workflowSubtitle:
      "Four focused stages from camera capture to a ready-to-share PDF or JPEG.",
    workflowViewScreenshotLabel: "View in screenshot gallery",
    workflowStages: [
      {
        id: "capture",
        stepNumber: 1,
        tabLabel: "Camera & Modes",
        title: "Capture with Purpose-Built Modes",
        description:
          "Pick the right capture mode for Documents, ID Cards, Books, or Multi-Page Batch scanning right inside the camera.",
        highlights: [
          "Supports Document, ID Card, Book, and Batch modes",
          "Retake frames or import existing images from gallery",
        ],
        screenshotId: "ss-3",
      },
      {
        id: "edge-detect",
        stepNumber: 2,
        tabLabel: "Edge Detection",
        title: "Automatic Edge & Perspective Correction",
        description:
          "ScanSaku detects document corners automatically so angled shots straighten cleanly without desk clutter.",
        highlights: [
          "Fine-tune all four corner points manually",
          "On-device perspective flattening with no internet",
        ],
        screenshotId: "ss-4",
      },
      {
        id: "filter",
        stepNumber: 3,
        tabLabel: "Filters",
        title: "Sharpen Readability in One Tap",
        description:
          "Apply document presets such as Magic Color, Grayscale, or Black & White so text stays crisp and legible.",
        highlights: [
          "Live preview before saving changes",
          "Adjust brightness, contrast, and page rotation",
        ],
        screenshotId: "ss-6",
      },
      {
        id: "export",
        stepNumber: 4,
        tabLabel: "Export PDF/JPEG",
        title: "Export & Share at the Right Size",
        description:
          "Export single or multi-page scans as PDF or JPEG with file size estimates, compression controls, and optional watermark.",
        highlights: [
          "Quality presets with estimated file size",
          "Save locally in folders or share directly",
        ],
        screenshotId: "ss-8",
      },
    ],
  },
  featuresPage: {
    viewScreenshotLabel: "View related screenshot",
  },
  screenshotsPage: {
    emptyMessage:
      "Official screenshots are being prepared. You can inspect the official ScanSaku repository on GitHub.",
    closeLabel: "Close preview",
    prevLabel: "Previous screenshot",
    nextLabel: "Next screenshot",
  },
  aboutPage: {
    purposeTitle: "Why ScanSaku Exists",
    purposeParagraphs: [
      "ScanSaku turns photos of paper or cards into clean documents with automatic edge detection, then exports to PDF, Word, JPG, or PNG.",
      "Everything runs locally on your phone with no internet permission, so files never leave unless you share them.",
    ],
    specsTitle: "Technical Details & License",
    techStackLabel: "Built With",
    platformLabel: "Minimum Android",
    architectureLabel: "Device Architecture",
    licenseLabel: "License",
    repoLabel: "Official Repository",
    buildFromSourceTitle: "Building from Source",
    buildFromSourceNote:
      "Source code is open on GitHub and builds with JDK 17 and Android SDK (platform 37).",
  },
  howToUsePage: {
    installTitle: "1. Download & Install the APK",
    usageTitle: "2. Four Steps to Scan a Document",
    faqTitle: "3. FAQ & Troubleshooting",
    faqCategories: {
      install: "Installation",
      usage: "Usage",
      privacy: "Privacy & Data",
      troubleshooting: "Troubleshooting",
    },
  },
  updatesPage: {
    emptyMessage:
      "Detailed release notes are published directly on the official ScanSaku GitHub Releases page.",
    addedLabel: "New Features",
    fixedLabel: "Bug Fixes",
    improvedLabel: "Improvements",
    viewReleaseLabel: "Open GitHub Releases",
  },
  downloadPage: {
    downloadButtonLabel: "Download ScanSaku.apk (Latest Release)",
    allReleasesLabel: "View All Versions on GitHub Releases",
    versionLabel: "Verified Version",
    versionFallback: "See latest version on GitHub Releases",
    sizeLabel: "APK File Size",
    sizeFallback: "Listed on the GitHub Releases page",
    requirementsTitle: "Device Requirements",
    securityTitle: "File Security & Authenticity",
    securityPoints: [
      "Download links point only to official releases at github.com/Arxy-Wins/ScanSaku.",
      "No internet permission; camera access is the only permission requested.",
      "Officially distributed via GitHub Releases APK (not yet on Google Play Store).",
    ],
    installTitle: "Installation Steps",
    qrTitle: "Scan on Android Phone",
    qrDescription:
      "Point your phone camera at this QR code to open the official APK download link directly.",
  },
  contactPage: {
    channelsTitle: "Official Channels",
    emailLabel: "Support Email",
    issuesLabel: "Bug Reports & Suggestions",
    issuesDescription:
      "Report bugs or suggest improvements directly on GitHub Issues so they are tracked openly.",
    supportTitle: "Support ScanSaku",
    supportDescription:
      "ScanSaku is free with all features unlocked. If it helps you, star it on GitHub or support via Trakteer.",
    supportButtonLabel: "Support on Trakteer",
    formTitle: "Send a Message or Report",
    formNote:
      "This form sends no data to a server. Your message opens as an email draft or GitHub Issue.",
    quickFaqTitle: "Quick Answers",
    formLabels: {
      name: "Name",
      email: "Your Email",
      category: "Topic",
      categories: {
        question: "General Question",
        suggestion: "Feature Suggestion",
        bug: "Bug Report",
      },
      subject: "Subject",
      message: "Message",
      submitEmail: "Open Official Email Draft",
      submitIssue: "Create GitHub Issue",
    },
  },
  privacyPage: {
    lastUpdatedLabel: "Updated based on official documentation",
    lastUpdatedDate: "2026-12-12",
    summaryCallout:
      "ScanSaku has no internet permission. All scanning, editing, and storage happen strictly on your device.",
  },
  footer: {
    tagline:
      "Free Android document scanner with no ads, no account, and offline processing.",
    linksTitle: "Navigation",
    officialTitle: "Official Links",
    copyright: "Copyright © 2026 ScanSaku | PolyForm Noncommercial 1.0.0 License",
  },
  features: [
    {
      id: "scan",
      title: "Scan",
      summary: "Auto edge detection with three scan modes.",
      items: [
        {
          id: "auto-edge",
          title: "Auto Edge Detection & Corner Adjustment",
          benefit:
            "Detects paper and card edges (ID, bank, student cards) automatically with draggable corners.",
          screenshotId: "ss-4",
        },
        {
          id: "scan-modes",
          title: "Three Scan Modes",
          benefit:
            "Single photo, Multi-page, and Front & back (both card sides on one A4 page).",
          screenshotId: "ss-3",
        },
        {
          id: "import-media",
          title: "Import from Gallery or PDF",
          benefit: "Import gallery photos or PDF files to clean up and re-export.",
          screenshotId: "ss-9",
        },
      ],
    },
    {
      id: "edit",
      title: "Edit",
      summary: "Filters, rotation, finger signatures, and eraser.",
      items: [
        {
          id: "filters",
          title: "Document Color Filters",
          benefit:
            "Original, Bright, Grayscale, and Black & White filters for sharp text.",
          screenshotId: "ss-6",
        },
        {
          id: "rotate-flip",
          title: "Rotate and Flip",
          benefit: "Fix sideways or upside-down pages in one tap.",
          screenshotId: "ss-5",
        },
        {
          id: "signature",
          title: "Finger Signature",
          benefit: "Add one or more finger signatures to any page.",
          screenshotId: "ss-5",
        },
        {
          id: "eraser",
          title: "Eraser Tool",
          benefit: "Cover unwanted scribbles or stains on scanned pages.",
          screenshotId: "ss-5",
        },
      ],
    },
    {
      id: "share",
      title: "Share",
      summary: "Multi-format export with size presets and watermarks.",
      items: [
        {
          id: "export-formats",
          title: "Export PDF, Word, JPG, or PNG",
          benefit: "Choose your output format and file size (Small, Medium, Original).",
          screenshotId: "ss-8",
        },
        {
          id: "watermark",
          title: "Verification Watermark",
          benefit:
            "Add watermarks like \"For verification only\" on sensitive ID copies.",
          screenshotId: "ss-8",
        },
        {
          id: "merge-docs",
          title: "Merge Documents",
          benefit: "Organize multiple pages and merge documents into one file.",
          screenshotId: "ss-7",
        },
      ],
    },
    {
      id: "organize",
      title: "Organize",
      summary: "Folders, fast search, dark mode, and two languages.",
      items: [
        {
          id: "folders-search",
          title: "Folders & Search",
          benefit: "Group scans into folders and find files quickly.",
          screenshotId: "ss-9",
        },
        {
          id: "theme-mode",
          title: "Light and Dark Mode",
          benefit: "Follows your device theme or switches between light and dark.",
          screenshotId: "ss-2",
        },
        {
          id: "bilingual-app",
          title: "Indonesian & English UI",
          benefit: "Switch between Indonesian and English anytime in Settings.",
          screenshotId: "ss-10",
        },
      ],
    },
  ],
  screenshots: enScreenshots,
  releases: [],
  guides: [
    {
      stepNumber: 1,
      group: "install",
      title: "Download ScanSaku.apk",
      instruction:
        "Download ScanSaku.apk from the Download page (links to official GitHub Releases at Arxy-Wins/ScanSaku).",
      tip: "Requires Android 10+ on a 64-bit (arm64) device.",
    },
    {
      stepNumber: 2,
      group: "install",
      title: "Open & Allow Installation",
      instruction:
        "Open ScanSaku.apk on your phone and allow installation from that source if prompted.",
      tip: null,
    },
    {
      stepNumber: 1,
      group: "usage",
      title: "Tap Scan & Capture",
      instruction: "Tap Scan and photograph your paper or card.",
      tip: "Use a contrasting surface and good lighting for accurate edge detection.",
    },
    {
      stepNumber: 2,
      group: "usage",
      title: "Check the Blue Frame",
      instruction: "Inspect the blue frame and drag corner handles if needed.",
      tip: null,
    },
    {
      stepNumber: 3,
      group: "usage",
      title: "Edit if Needed",
      instruction:
        "Apply filters, rotate/flip, sign, or erase marks, then tap Done.",
      tip: null,
    },
    {
      stepNumber: 4,
      group: "usage",
      title: "Share or Save to Downloads",
      instruction:
        "Tap Share, choose format (PDF, Word, JPG, PNG), size, or watermark, then send or save to Downloads.",
      tip: "Save important files to Downloads so they survive app uninstallation.",
    },
  ],
  faqs: [
    {
      id: "faq-internet",
      category: "privacy",
      question: "Does ScanSaku need an internet connection?",
      answer: "No. ScanSaku works offline and requests no internet permission.",
    },
    {
      id: "faq-uninstall",
      category: "privacy",
      question: "What happens to documents if I uninstall ScanSaku?",
      answer:
        "Files in private app storage are deleted on uninstall. Save important ones to Downloads.",
    },
    {
      id: "faq-requirements",
      category: "install",
      question: "Which Android devices are supported?",
      answer: "Android 10 or newer on a 64-bit (arm64) phone.",
    },
    {
      id: "faq-edge",
      category: "troubleshooting",
      question: "What if automatic edge detection is off?",
      answer:
        "Use a contrasting surface with good lighting, then drag the blue corner handles on the review screen.",
    },
    {
      id: "faq-card",
      category: "usage",
      question: "How do I scan both sides of an ID or bank card?",
      answer:
        "Pick Front & back mode in the camera. Both sides fit on one A4 page and support watermarks.",
    },
  ],
  privacySections: [
    {
      id: "permissions",
      title: "Device Permissions",
      points: [
        "No internet permission requested.",
        "Only camera access is requested to photograph documents.",
      ],
    },
    {
      id: "data-collection",
      title: "Data, Accounts & Trackers",
      points: [
        "No account registration or sign-in.",
        "No servers, analytics, trackers, or ads.",
        "Documents leave your phone only when you tap Share.",
      ],
    },
    {
      id: "storage",
      title: "Local Storage",
      points: [
        "All scanning and editing run locally on your device.",
        "Files stay in private app storage and are deleted on uninstall.",
        "Save important files to Downloads to keep a backup.",
      ],
    },
  ],
};
