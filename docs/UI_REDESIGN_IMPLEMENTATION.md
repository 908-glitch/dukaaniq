# UI Redesign Implementation

## Reference direction
The supplied mobile reference is the visual baseline: charcoal application shell, near-black metric cards, olive microphone button, high-contrast status accents, minimal content and persistent five-section bottom navigation.

## Home hierarchy
- Compact shop identity and demo status.
- Today's sales as the largest metric.
- Pending udhaar and cash in drawer as two secondary metrics.
- A short list of priority actions with a direct link to the relevant section.
- One prominent voice action and concise local-demo disclosure.

## Uniformity
The same dark visual system is applied to Home, Ledger, Hisaab, Shop Intelligence, Phone IVR, forms, status labels, toasts and shared assistant panel.

## Navigation
- Mobile: fixed five-section bottom nav (Home, Ledger, Hisaab, Insights, IVR), safe-area-aware.
- Desktop: left sidebar.
- Global assistant entry remains available in the header; Home has a large central voice action.

## Language and feedback
- Hindi remains the initial UI language.
- Full-interface Hindi/English switch is preserved.
- Voice language remains a separate preference.
- Transaction review/confirmation and action feedback are retained.
- Failed permission/transcription explains recovery; typed input stays available.

## Ledger responsiveness
On narrow screens, customer rows are displayed as labelled cards rather than forcing a wide horizontal data table.

## Validation still required
Inspect the new build on real Android and desktop screens. Review Hindi translation quality, large text/accessibility, 320px widths, landscape, and the actual merchant workflow.
