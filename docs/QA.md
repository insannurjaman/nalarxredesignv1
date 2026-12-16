# Nalar homepage verification

16 December 2026 · Local production build

## Results

| Check | Result |
| --- | --- |
| Next.js build and TypeScript | Passed. The homepage is prerendered. |
| Chrome responsive checks | Passed at 320, 375, 390, 741, 768, 951, 1024, 1440 and 1920 CSS pixels in English and Indonesian, both themes. |
| Content and controls | One H1, internal fragment destinations, viewport overflow, hero overlap and minimum control height checked. |
| Accessibility | Axe found zero violations across the tested WCAG tags on four default screens, the Vault record, the demo dialog and mobile Indonesian dark mode. |
| User journeys | Product selection, stock forecast, all five briefing steps, approval, hold, autoplay, twelve agent examples and their demo selections, six industries, FAQ, desktop and mobile menus and preference persistence passed. |
| Motion | Checked unique light and dark colors across all roles. Validated WebGL initialization, absence of playback buttons, a reduced-motion start, and a simulated WebGL failure with working figure navigation. |
| WebKit | Emulated touch at 390px and 768px. Checked theme change, figure selection and all three stock example states on the revised page. |
| Network boundary | The test checked requests within the prototype flow. No form submission, external data transfer or tracking request was observed. External links were not submitted. |

## Lighthouse 13.8.0 (before the illustration revision)

| Local profile | Performance | Accessibility | Largest contentful paint | Total blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mobile | 97 | 100 | 0.91 s | 198 ms | 0 |
| Desktop | 100 | 100 | 0.25 s | 0 ms | 0 |

These are single-run laboratory measurements from a localhost production server. Hosting latency, physical devices and field traffic may produce different results. The audit covers the homepage only. Automated accessibility checks cannot certify full WCAG conformance. A human screen-reader pass, physical-device tests and executive usability testing remain open.

## Corrections from review

- Repaired the fallback mask dimensions and added a non-repeating mask so the static illustration stays centered.
- Included the visible EN or ID in each language control's accessible name.
- Kept figure geometry stable during resize. Added a staggered dot transition between illustrations.
- Connected the hero link to [the product walkthrough](../components/REHEARSAL.md). The final step waits for a person.
- Preloaded the local italic font after observing the hero heading shift during a cold mobile load. The repeat test recorded zero layout shift.
- Checked the industry photo in full-page captures. The first image now loads with low priority.

## Reference renders

Use these reduced-motion images as the visual baseline. The live prototype adds movement.

| Width | Light | Dark |
| --- | --- | --- |
| Desktop | [First screen](previews/1440-en-light-hero.png) · [Full page](previews/1440-en-light.png) | [First screen](previews/1440-en-dark-hero.png) · [Full page](previews/1440-en-dark.png) |
| Mobile | [First screen](previews/390-en-light-hero.png) · [Full page](previews/390-en-light.png) | [First screen](previews/390-en-dark-hero.png) · [Full page](previews/390-en-dark.png) |
