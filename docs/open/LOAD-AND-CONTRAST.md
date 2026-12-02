---
status: open
lane: standard
issues: []
owner: Ben
updated: 2026-12-01
---

# Portfolio load, intro transition and Systems contrast

Owner reports (2026-12-01): "Systems text contrast on pillar view"; "transitions from first
landing page to pillars feels laggy at points... timing and flow of components".

## Changes

- **Contrast:** a soft radial darkening sits behind each collapsed pillar title (all three
  pillars, same treatment). Title colours, fonts and layout are unchanged.
- **Intro to pillars:** 200 ms after the intro paints, the pillars' code and the three pillar
  photos start loading, so they are ready before Enter. Enter still loads them if clicked earlier.
- **Intro light effect:** desktop renders at 1x pixel ratio instead of 2x (a soft blurred glow,
  so no visible change); mobile unchanged.
- Onboarding ships in the entry bundle (one less request before the intro shows); Material
  Symbols requests only the seven icons used.

## Measured (headless Chrome, sampled pixels from real screenshots)

| Text (collapsed pillar view) | Before, worst / median | After, worst / median | Target |
|---|---|---|---|
| Systems title, 390 px | 1.54 / 2.86 | 3.59 / 4.76 | 3:1 |
| Systems title, 1440 px | 1.36 / 3.37 | 3.15 / 4.94 | 3:1 |
| Systems subtitle, 1440 px | 3.78 / 8.33 | 6.92 / 9.49 | 4.5:1 |
| Narrative title, 1440 px | 2.93 / 3.82 | 6.45 / 7.72 | 3:1 |

| Intro to pillars (mobile) | Before | After |
|---|---|---|
| Click to app shown | 1157 ms | 857 ms |
| Click to pillar photos shown | 2050 ms (5183 ms on slow network) | 857 ms (878 ms slow) |

Desktop: the GPU-backed baseline idled at 33 fps with the effect drawn at 2880x1800. A later run
fell back to software rendering, where the change measured about 3x faster (4.3 vs 1.3 fps), but
GPU-backed desktop timings after the change are not yet measured.
