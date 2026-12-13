# Quickstart & Validation Guide: Smooth Damped Scroll & Layered Depth Parallax

**Feature**: `003-smooth-scroll-parallax` | **Date**: 2026-12-13

## Prerequisites

- Install `lenis`: `pnpm add lenis`

## Automated Verification Commands

```powershell
rtk pnpm lint
rtk pnpm exec tsc --noEmit
rtk pnpm test
```

## Browser Verification Scenarios

1. **Desktop Damped Scroll & Sync (`1440x900`)**:
   - Open `http://localhost:3000/id` on a fine-pointer desktop viewport.
   - Verify `html` carries Lenis active class (`lenis lenis-smooth`) when reduced motion is off.
   - Scroll down with wheel, verify `ScrollProgress` updates and `BackToTopButton` appears > `400px` and returns cleanly to `y = 0`.
   - Scroll inside `/id/contact` `#contact-message` textarea with long text: verify inner textarea scrolls without scrolling the outer page.
   - Submit empty `/id/contact` form while scrolled away: verify first invalid input scrolls into view cleanly.
   - Open a screenshot modal on `/id/screenshots`: verify Lenis pauses while `data-scroll-locked` is present and resumes when closed.
2. **Hero & Preview Parallax (`320x568` & `1440x900`)**:
   - On `/id` and `/en`, scroll from `y = 0` to `y = 500` and confirm Hero text, scanner corner frame, and phone frame shift at different vertical rates without overlapping or overflowing horizontally (`0px` overflow at `320px`).
   - Scroll through the screenshot preview strip (`ss-*`) and confirm smooth vertical depth motion with `0px` horizontal overflow.
3. **Reduced Motion & Mobile Touch**:
   - Emulate `prefers-reduced-motion: reduce`: verify `lenis` is inactive (`!html.classList.contains("lenis")`) and parallax offsets remain `0`.
