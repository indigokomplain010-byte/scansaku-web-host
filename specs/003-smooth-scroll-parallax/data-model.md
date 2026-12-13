# Phase 1 Data Model: Smooth Damped Scroll & Layered Depth Parallax

**Feature**: `003-smooth-scroll-parallax` | **Date**: 2026-12-13

## Context & Runtime State (Client-Only, No Domain Data Changes)

This feature introduces no static content schema (`SiteContent`) or database entities. It manages client-side runtime scroll context and motion configuration:

### `SmoothScrollContextValue`

| Field | Type | Behavior |
| --- | --- | --- |
| `scrollToTop` | `(immediate?: boolean) => void` | Stops/scrolls Lenis to `0` when active, otherwise falls back to `window.scrollTo` |
| `scrollToTarget` | `(target: HTMLElement \| string \| number, options?: { immediate?: boolean; offset?: number }) => void` | Scrolls cleanly via Lenis when active or native `scrollIntoView` / `window.scrollTo` when inactive |

### `SmoothScrollConfig`

- `lerp`: `0.085` (balanced damped deceleration)
- `wheelMultiplier`: `0.9`
- `smoothWheel`: `true`
- Activation gate: `matchMedia("(pointer: fine)") && !matchMedia("(prefers-reduced-motion: reduce)")`
