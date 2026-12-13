# Feature Specification: Smooth Damped Scroll & Layered Depth Parallax

**Feature Branch**: `003-smooth-scroll-parallax`

**Created**: 2026-12-13

**Status**: Draft

**Input**: User description: "Tambahkan fitur Smooth / Damped Scroll (pelan dan tertahan yang seimbang di perangkat desktop pointer halus, dengan touch mobile tetap natural) dan Parallax Scrolling (di Hero Mockup, layer sudut scanner, serta kartu preview screenshot di Beranda untuk mobile dan desktop, tetap menghormati reduced-motion)."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Balanced Damped Scrolling on Desktop (Priority: P1)

A visitor browsing the official website on a desktop or laptop with a mouse wheel or trackpad experiences smooth, slightly damped inertial vertical scrolling so reading through product sections feels fluid and refined rather than stepped or abrupt, while visitors on touchscreens keep native mobile scroll feel.

**Why this priority**: Smooth wheel/trackpad damping defines the overall tactile feel of every page on desktop and must work safely alongside native mobile touch scrolling before visual parallax effects layer on top.

**Independent Test**: Open any page on a desktop viewport with a fine pointer, scroll via mouse wheel or trackpad, observe smooth decelerating motion, then test on a mobile touch viewport and under reduced-motion preference to verify native scroll behavior is preserved.

**Acceptance Scenarios**:

1. **Given** a visitor is using a desktop device with a fine pointer and has not enabled reduced motion, **When** scrolling vertically with a mouse wheel or trackpad, **Then** page scrolling moves with balanced, damped inertia rather than harsh stepped jumps while remaining responsive enough to navigate long pages without lag.
2. **Given** a visitor is using a smartphone or touch-first device (coarse pointer), **When** swiping vertically, **Then** native touch scrolling behavior is preserved without artificial lag or scroll hijacking.
3. **Given** a visitor enables the system reduced-motion setting, **When** scrolling on any device, **Then** inertial damping is disabled and standard immediate scrolling is used.

---

### User Story 2 - Subtle Layered Parallax on Homepage Hero & Screenshot Preview (Priority: P2)

A visitor scrolling down the homepage on mobile or desktop sees gentle vertical depth separation between the hero introduction, the phone mockup, its scanner corner frame, and the homepage screenshot preview strip, making ScanSaku's visual presentation feel alive and dimensional without obstructing text.

**Why this priority**: Subtle parallax reinforces ScanSaku's document-scanner identity on the primary landing page while remaining non-intrusive and legible across all screen sizes.

**Independent Test**: Open the Indonesian or English homepage on both 320px mobile and 1440px desktop viewports, scroll slowly through the hero section and screenshot preview section, and confirm distinct vertical depth movement with zero text overlap and zero horizontal overflow.

**Acceptance Scenarios**:

1. **Given** a visitor is on the homepage (`/id` or `/en`) without reduced motion enabled, **When** scrolling past the hero section, **Then** the hero text column, the phone mockup, and the scanner corner frame shift vertically at subtly different speeds to create clear foreground-background depth.
2. **Given** a visitor continues scrolling down the homepage to the real-app screenshot preview strip, **When** the preview cards travel through the viewport, **Then** the preview strip applies subtle vertical parallax depth while keeping every card readable and aligned.
3. **Given** a visitor enables the reduced-motion preference, **When** scrolling through the homepage, **Then** all hero and preview elements remain at fixed resting offsets with zero parallax displacement.

---

### User Story 3 - Seamless Synchronization with Site Navigation & Interactive Controls (Priority: P3)

A visitor interacting with navigation links, the Back-to-Top button, contact form validation scroll-to-error, hash anchors, or the screenshot preview lightbox experiences predictable scroll positioning that never fights damped scrolling.

**Why this priority**: Smooth scrolling breaks user trust if modal dialogs continue scrolling underneath, page changes land mid-page, or Back-to-Top conflicts with active scroll inertia.

**Independent Test**: Scroll down a page on desktop, trigger route navigation, activate Back-to-Top, submit an empty contact form to trigger error scrolling, and open a screenshot modal dialog; verify each interaction leaves scroll position and lock state accurate.

**Acceptance Scenarios**:

1. **Given** a visitor is scrolled down any page while damped scrolling is active, **When** navigating to another page or activating Back-to-Top, **Then** any remaining scroll momentum stops cleanly and the viewport returns to the top (or target section when a URL hash is present).
2. **Given** a visitor opens a full-screen modal dialog (such as the screenshot lightbox) or views a route-loading screen, **When** scrolling with the mouse wheel, **Then** background page scroll remains paused until the modal or loading screen closes.
3. **Given** a visitor submits an incomplete contact form while scrolled away from an invalid field, **When** validation scrolls to the first invalid input, **Then** that input smoothly scrolls into view cleanly without conflict.

---

### Edge Cases

- What happens when a visitor drags the browser's native scrollbar thumb or presses Page Down / Space / Home / End? Native keyboard and scrollbar interactions remain responsive and stay synchronized with the scroll progress indicator and Back-to-Top threshold.
- What happens inside nested scrollable controls such as a multi-line message box in the contact form? Scrolling inside a scrollable textarea scrolls its inner content cleanly without unintended page lockups.
- What happens on 320px Mobile S viewports during parallax motion? Subtle vertical offsets remain clipped cleanly inside section boundaries and never trigger horizontal page overflow.
- What happens if a desktop device has both a touchscreen and a mouse/trackpad? Damped scrolling activates only when the primary pointer is fine (`pointer: fine`) and reduced motion is off, keeping touchscreens natural.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: On desktop fine-pointer devices where reduced motion is not preferred, the site MUST apply balanced damped inertial scrolling across localized pages (targeting smooth, controlled deceleration without sluggish lag).
- **FR-002**: On coarse-pointer/touch-first mobile devices or when reduced motion is enabled, inertial scroll damping MUST remain inactive so native scrolling behavior is preserved.
- **FR-003**: On the homepage (`/id` and `/en`), the hero section MUST render layered vertical parallax across the hero text column, the phone mockup, and the scanner corner frame on both mobile and desktop viewports.
- **FR-004**: On the homepage (`/id` and `/en`), the real-app screenshot preview strip MUST apply subtle vertical parallax depth during scroll on both mobile and desktop viewports.
- **FR-005**: All parallax motion MUST automatically disable when reduced motion is preferred and MUST NOT cause vertical text overlap, clipped headlines, or horizontal page overflow on viewports from 320px upward.
- **FR-006**: Damped scrolling MUST pause when a modal dialog locks page scroll and MUST reset/synchronize cleanly during route changes, URL hash navigation, Back-to-Top activation, scroll progress tracking, and form validation error scrolling.
- **FR-007**: Vertical scroll snapping MUST NOT be enforced globally across pages so sections of varying heights remain freely readable.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Desktop fine-pointer scrolling demonstrates smooth, decelerating scroll displacement across long pages without stuttering or fighting the Back-to-Top button, scroll progress bar, or modal dialogs.
- **SC-002**: Homepage hero layers and screenshot preview cards exhibit measurable vertical parallax separation during scroll on both 320px and 1440px viewports while keeping `0px` horizontal overflow and `0` reduced-motion displacement when reduced motion is active.
- **SC-003**: Touch scrolling on mobile viewports, inner textarea scrolling on the contact page, and route-change scroll-to-top resets work identically to baseline with zero stuck scroll states.
- **SC-004**: All automated quality gates (linting, strict type checking, and test suite) pass with zero errors and zero console errors in browser verification.

## Assumptions

- Smooth damped scrolling uses balanced inertia tuned for readability (not extreme cinematic slow-motion) so visitors scanning documentation, features, or FAQs are not slowed down excessively.
- Parallax offsets remain subtle (tens of pixels rather than large multi-hundred-pixel shifts) so authentic ScanSaku UI screenshots and hero CTAs remain clear and immediately actionable above the fold.
- Scroll snapping is intentionally excluded from this feature per product readability priorities.
