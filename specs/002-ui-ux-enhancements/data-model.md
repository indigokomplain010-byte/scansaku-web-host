# Phase 1 Data Model: UI & UX Enhancements

**Feature**: `002-ui-ux-enhancements` | **Date**: 2026-12-13

## Entities

### `ScanWorkflowStage` (added to `lib/content/types.ts`)

Represents one verified stage of the ScanSaku scanning workflow displayed in `ScanWorkflowTabs` on `/[locale]`.

| Field | Type | Constraints / Validation |
| --- | --- | --- |
| `id` | `string` | Unique stable slug (`"capture"`, `"edge-detect"`, `"filter"`, `"export"`), identical across `id` and `en` |
| `stepNumber` | `1 \| 2 \| 3 \| 4` | Sequential 1..4 |
| `tabLabel` | `string` | Concise label for the tab trigger (1–3 words, no em-dashes) |
| `title` | `string` | Stage heading |
| `description` | `string` | Concise 1–2 sentence factual description grounded in `docs/README-ScanSaku.md` |
| `highlights` | `string[]` | 2–3 verified capability bullets |
| `screenshotId` | `string` | Must match an existing `ScreenshotAsset.id` (`"ss-3"`, `"ss-4"`, `"ss-6"`, `"ss-8"`) |

### `SiteContent` Extensions (`lib/content/types.ts`, `id.ts`, `en.ts`)

- `home.workflowTitle: string`
- `home.workflowSubtitle: string`
- `home.workflowViewScreenshotLabel: string`
- `home.workflowStages: ScanWorkflowStage[]` (exact length `4`, matching IDs and `screenshotId`s across `id` and `en`)
- `downloadPage.qrTitle: string`
- `downloadPage.qrDescription: string`

## Content Integrity & Bilingual Parity Rules

- `tests/content-integrity.test.ts` must verify:
  1. Both `id` and `en` define `4` `home.workflowStages` with matching `id`, `stepNumber`, and `screenshotId`.
  2. Every `workflowStage.screenshotId` resolves to a valid screenshot in `getScreenshots(locale)`.
  3. No em-dashes (`—`) appear in any newly added copy.
