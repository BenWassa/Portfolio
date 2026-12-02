---
status: closed
lane: standard
issues: [35]
owner: Ben
updated: 2026-12-01
---

Closed 2026-12-01: PR #75 superseded this visual review. [Issue #35 tracking](../open/APP-ICON-CORNERS.md) records the pause on corner rounding.

# App icon standardization: five-icon before/after review

**Portfolio issue:** [#35](https://github.com/BenWassa/Portfolio/issues/35) · **Draft PR:** [#67](https://github.com/BenWassa/Portfolio/pull/67)

This review compares the existing square app assets on [`main` at 1c8775d4](https://github.com/BenWassa/Portfolio/commit/1c8775d47bd1672a7b39ba854ac0f517824bb6b9) with their corrected versions on [PR #67 at 7c8955a9](https://github.com/BenWassa/Portfolio/commit/7c8955a908ff21cc10d93d33fc00f61997168e8f). URLs are pinned to immutable commits so the before/after views cannot silently change after a merge. These are the real PNG files rendered by GitHub, **not recreated mockups**. PR #67 remains **unmerged** pending owner review.

**Target:** 1024 × 1024 RGBA, 22.5% circular corners (±2.5 percentage points), no outer padding or baked-in shadow, at least 97% fill. Mobile views reproduce the intended 90px display width. Original branding is retained. Chef’s Journal already has the orange chef-hat icon on current `main`; this PR corrects the padding and shape of that existing icon, not a screenshot-to-icon replacement.

| Icon | Before · 200px | After · 200px | Mobile · 90px before / after |
|---|---|---|---|
| **Chef’s Journal**<br>Existing chef-hat artwork retained; padding and silhouette corrected | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/chefs-journal.png" width="200" alt="Chef’s Journal before at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/chefs-journal.png" width="200" alt="Chef’s Journal after at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/chefs-journal.png" width="90" alt="Chef’s Journal before at 90 pixels"> <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/chefs-journal.png" width="90" alt="Chef’s Journal after at 90 pixels"> |
| **Punchbuggy**<br>Remove uneven gutters; retain existing car and lettering | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/punchbuggy.png" width="200" alt="Punchbuggy before at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/punchbuggy.png" width="200" alt="Punchbuggy after at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/punchbuggy.png" width="90" alt="Punchbuggy before at 90 pixels"> <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/punchbuggy.png" width="90" alt="Punchbuggy after at 90 pixels"> |
| **Hearth**<br>Existing light icon only; dark-mode redesign deferred | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/hearth.png" width="200" alt="Hearth before at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/hearth.png" width="200" alt="Hearth after at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/hearth.png" width="90" alt="Hearth before at 90 pixels"> <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/hearth.png" width="90" alt="Hearth after at 90 pixels"> |
| **PushUp Challenge**<br>Correct edge padding and centring | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/pushup.png" width="200" alt="PushUp Challenge before at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/pushup.png" width="200" alt="PushUp Challenge after at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/pushup.png" width="90" alt="PushUp Challenge before at 90 pixels"> <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/pushup.png" width="90" alt="PushUp Challenge after at 90 pixels"> |
| **Morpheus**<br>Remove transparent gutter while retaining existing illustration | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/morpheus.png" width="200" alt="Morpheus before at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/morpheus.png" width="200" alt="Morpheus after at 200 pixels"> | <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/1c8775d47bd1672a7b39ba854ac0f517824bb6b9/src/public/assets/projects/morpheus.png" width="90" alt="Morpheus before at 90 pixels"> <img src="https://raw.githubusercontent.com/BenWassa/Portfolio/7c8955a908ff21cc10d93d33fc00f61997168e8f/src/public/assets/projects/morpheus.png" width="90" alt="Morpheus after at 90 pixels"> |

## Review gates

- [ ] Owner confirms every before/after comparison at desktop and mobile sizes (especially crop boundaries, text, halos, and light/dark backgrounds).
- [x] Branch-targeted geometry and repo-wide audit checks: the five corrected assets pass, all 1024×1024, 22.3% measured, 100% fill in the recorded CI run.
- [x] Final-head PR checks passed.
- [ ] After PR #66 is approved/merged, reconcile the overlapping `APP-ICON-CORNERS.md` audit table before merging #67; rerun the complete 16-card audit.

Related independent [drop before/after review](DROP-ICON-1024-PREVIEW.png) was prepared for PR #66. **Landscape artwork and Hearth dark-mode redesign are excluded.**
