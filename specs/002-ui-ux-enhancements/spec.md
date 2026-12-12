# Feature Specification: UI & UX Enhancements (Back-to-Top, Desktop APK QR Code, Interactive Scan Workflow)

**Feature Branch**: `002-ui-ux-enhancements`

**Created**: 2026-12-13

**Status**: Draft

**Input**: User description: "Tambahkan 3 fitur peningkatan UI & UX pada scansaku-web: tombol Back-to-Top mengambang saat scroll jauh, QR Code unduh APK di halaman /download untuk pengguna desktop ke HP Android, dan Interactive Scan Workflow Tabs (4 tahap nyata ScanSaku beserta pratinjau screenshot asli) di Beranda (/id dan /en)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Quick Return to Top on Long Pages (Priority: P1)

A visitor browsing long pages on mobile or desktop (such as the homepage, features list, or screenshot gallery) wants to return to the top navigation bar without manually scrolling all the way back up.

**Why this priority**: Mobile pages on the site span several screens in height; reducing scroll fatigue directly improves navigation comfort across every page.

**Independent Test**: Open any long page, scroll past the initial viewport threshold, activate the floating Back-to-Top control, and verify the page returns smoothly to the top while the control hides again near the top.

**Acceptance Scenarios**:

1. **Given** a visitor is near the top of any page, **When** the vertical scroll position is below the visibility threshold, **Then** the Back-to-Top button remains hidden so it does not obstruct hero content.
2. **Given** a visitor has scrolled down a page past the visibility threshold, **When** the page is not in a route-transition loading state, **Then** a floating Back-to-Top button becomes visible in an accessible corner without overlapping primary text or causing horizontal overflow.
3. **Given** the Back-to-Top button is visible, **When** the visitor clicks or activates it via keyboard, **Then** the viewport scrolls back to the top of the page (instantaneous if reduced motion is preferred, smooth otherwise).

---

### User Story 2 - Desktop-to-Android QR Code on Download Page (Priority: P2)

A visitor browsing the official website on a desktop or laptop computer wants to install ScanSaku on their Android phone without manually typing the download URL or sending the link to themselves.

**Why this priority**: Because ScanSaku is an Android-only application, desktop visitors need a frictionless bridge to open the official APK download on their phone.

**Independent Test**: Open the download page on a desktop-width viewport, verify the QR code is displayed alongside the primary download button, scan it with a mobile camera, and confirm it resolves to the official ScanSaku APK release URL.

**Acceptance Scenarios**:

1. **Given** a visitor opens the download page on a tablet or desktop viewport, **When** viewing the download card, **Then** a high-contrast, scannable QR code pointing to the official ScanSaku APK release URL is displayed with a concise bilingual label.
2. **Given** a visitor opens the download page on a small mobile viewport, **When** viewing the download card, **Then** the QR code block is hidden so mobile visitors only see the direct tap-to-download button without extra vertical clutter.
3. **Given** a visitor switches between light and dark themes or between Indonesian and English locales, **When** viewing the QR code, **Then** the QR code retains sufficient contrast (quiet zone and dark modules on a light surface) to remain reliably scannable.

---

### User Story 3 - Interactive 4-Stage Scan Workflow Preview on Homepage (Priority: P3)

A first-time visitor on the homepage wants to understand how ScanSaku works from camera capture to PDF/JPEG export before downloading the app, by interactively stepping through the real workflow and seeing authentic app screenshots.

**Why this priority**: Showing the verified 4-stage scanning workflow interactively on the homepage communicates product value faster than static bullet points while honoring content integrity.

**Independent Test**: Open the Indonesian or English homepage, select each of the four workflow tabs in turn (via click or keyboard arrow keys), and verify the explanation and corresponding real app screenshot update accurately.

**Acceptance Scenarios**:

1. **Given** a visitor views the homepage in either `/id` or `/en`, **When** they reach the Interactive Scan Workflow section below the feature highlights, **Then** four selectable workflow stages are presented (Edge Detection & Camera, Perspective Correction, Document Filters, PDF/JPEG Export) with the first stage active by default.
2. **Given** the Interactive Scan Workflow section is visible, **When** the visitor selects another stage tab, **Then** the stage summary, key capability highlights, and preview image transition cleanly to the matching real ScanSaku screenshot.
3. **Given** a visitor navigates the tabs using a keyboard, **When** pressing Left/Right Arrow or Tab/Enter keys, **Then** focus moves predictably between tabs and updates the active panel with proper ARIA tab semantics.

---

### Edge Cases

- What happens when a visitor opens a route transition loading screen while scrolled down? The Back-to-Top button must stay hidden during route-transition loading so it does not float over the loading indicator.
- What happens if a visitor prefers reduced motion (`prefers-reduced-motion: reduce`)? Back-to-Top scrolling jumps directly to the top without animated scrolling, and tab/button transitions complete immediately without jarring motion.
- What happens on very narrow mobile screens (320px width)? Tab labels in the Interactive Scan Workflow wrap or scroll cleanly inside their container without causing horizontal page overflow, and the hidden QR code does not reserve empty horizontal space.
- What happens if the user switches language between `/id` and `/en`? All labels, ARIA descriptions, workflow stage titles/descriptions, and QR helper text reflect the active locale accurately.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST provide a floating Back-to-Top control across all localized pages that appears only after the user scrolls past a defined vertical offset (e.g., 400px) and hides when near the top or during route-transition loading.
- **FR-002**: Activating the Back-to-Top control MUST return focus/scroll position to the top of the page, respecting the user's reduced-motion preference.
- **FR-003**: The `/download` page MUST display a scannable QR code on tablet/desktop viewports (`sm` and above) encoding the exact official ScanSaku APK release URL from the centralized site configuration.
- **FR-004**: The QR code on `/download` MUST be hidden on narrow mobile viewports (below `sm`) and MUST always render with a clear quiet zone and high contrast in both light and dark themes.
- **FR-005**: The homepage (`/id` and `/en`) MUST include an Interactive Scan Workflow section presenting the 4 verified stages of ScanSaku's scanning flow, each paired with an authentic ScanSaku screenshot (`ss-1` through `ss-10`) and a link to the full screenshot gallery or relevant detail.
- **FR-006**: All interactive controls (Back-to-Top button, workflow tabs, tab panels) MUST support full keyboard navigation and screen-reader accessible labels in both Indonesian (`/id`) and English (`/en`).
- **FR-007**: All copy and visuals for the workflow stages MUST strictly reflect verified ScanSaku capabilities without fabricated features, metrics, or non-authentic mockups, maintaining full parity between Indonesian and English content sets.
- **FR-008**: None of the added UI elements may introduce horizontal page overflow on viewports from 320px (Mobile S) through Desktop.

### Key Entities *(include if feature involves data)*

- **ScanWorkflowStage**: Represents one step in the interactive homepage showcase (`id`, `stepNumber`, `title`, `description`, `highlights`, `screenshotId`), maintained with full parity in both Indonesian and English content datasets.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Visitors on any page scrolled past 400px can return to the top in a single click/tap without manual scrolling.
- **SC-002**: Desktop visitors on `/id/download` and `/en/download` can scan the displayed QR code with a standard mobile camera and land directly on the official ScanSaku APK release URL on the first scan.
- **SC-003**: Visitors on `/id` and `/en` can switch across all 4 workflow stages with zero layout shift or horizontal overflow on 320px, 768px, and 1440px viewports.
- **SC-004**: All automated quality gates (linting, strict type checking, and content-integrity/validation tests) pass with zero errors and zero console errors in browser verification.

## Assumptions

- The official ScanSaku APK release URL remains sourced from the single centralized site configuration (`OFFICIAL_SITE_CONFIG.latestApkUrl`).
- Existing authentic screenshots in `public/images/screenshot/` (`ss-1.webp` to `ss-10.webp`) are sufficient to represent all 4 workflow stages without adding new image assets.
- Bilingual content parity between `id` and `en` continues to be enforced by the project's content integrity test suite.
