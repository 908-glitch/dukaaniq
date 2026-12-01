# Mobile Viewport and Navigation Fix

## Symptom
On Android mobile preview, the top of the product content appeared clipped and the five-section navigation floated around the middle of the app frame, leaving a large blank area below it.

## Root cause addressed
The app had overlapping mobile navigation rules (sticky in one responsive block and fixed in a later dark-theme block), while the outer app shell used minimum height rather than a constrained viewport-height layout. This allowed the navigation/content relationship to vary in embedded previews and browser viewport configurations.

## Fix
- On mobile, constrain the app shell to `100dvh` (with `100vh` fallback) and make it a flex column.
- Keep the header as the first non-shrinking child.
- Make the content area the independently scrollable flex child with `min-height: 0`.
- Make the five-tab navigation the final non-shrinking child in normal flex flow, anchored to the bottom of the app shell rather than the device/browser viewport.
- Respect Android safe-area inset at the bottom.
- Remove reliance on fixed/ sticky positioning for the mobile section bar.
- On section changes, scroll the app's content scroller to the top as well as the document.
- Keep desktop layout rules unchanged.

## Manual verification still required
The CSS and JavaScript syntax pass and CI/Docker build can validate the code package, but only a real Android/embedded preview can confirm the final visual viewport. Validate:
1. No content starts behind the header.
2. No blank content panel separates the active section from navigation.
3. All five tabs stay at the bottom of the app frame.
4. The section content scrolls independently without moving the navigation.
5. Android gesture/three-button navigation safe area is respected.
6. Repeat in portrait and landscape and in Chrome plus the intended embedded preview.
