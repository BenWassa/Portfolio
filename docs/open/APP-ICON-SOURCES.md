---
status: open
lane: standard
issues: [35, 68]
owner: Ben
---

# Square card app icons

The table records the portfolio image before this change. All original portfolio
images were 1024 × 1024 px. Replaced PNGs remain in git history (`main` at `6703f4f`).
See the [contact sheet](APP-ICONS-CONTACT-SHEET.png) for the resulting card images in
portfolio order. PR #73 supplied the Hermes icon. PR #75 merged the app icon batch, including the V/A/I placeholders for Vox/Ares/Iris.
PR #75 shipped without new corner masks. Rounding resumed on 2026-12-02 at the owner’s
request. See [the current corner audit](APP-ICON-CORNERS.md). In PR #76, the 2027 icon goes on the new PushUp 2027 card
(Prototype). The 2026 icon stays on the original card (Completed).

| Card | Source repo | Icon source at `origin/main` | Previous image type | Action | Sizes and notes |
| --- | --- | --- | --- | --- | --- |
| drop | drop | `docs/icons/drop_rounded_app_icon.png` | Real app icon | Kept | Linked 720 × 720 icon matches the existing artwork. |
| STARK | STARK | `public/icons/stark-ascent-1024.png` | Other artwork | Replaced | 1024 × 1024 public master. Upstream describes the master as enlarged and references its 512 px derivative in the manifest. Open PR #76 points the card at the new STARK site. |
| Vox | Vox | Earlier portfolio artwork (git `61a585b:src/public/assets/projects/Vox.png`) | V placeholder | Restored earlier Project Vox artwork on 2026-12-02 | Copied the already-rounded 1024 × 1024 PNG unchanged to `Vox.png` and removed the temporary source copy. |
| Punchbuggy | punchbuggy | `public/icons/punchbuggy.png` | Real app icon | Kept | 1024 × 1024. |
| Hearth | hearth_v2 | `public/icons/icon-512.png` | Other artwork | Replaced | Shipped icon is 512 × 512. Copied at native resolution. Local Git checkout is nested under `hearth_v2/main`. |
| PushUp Challenge | the-pushup-challenge-2025 | `design/icon-source.png` | Real app icon (2026) | 2026 icon kept on the Completed card; 2027 icon goes on the Prototype card in PR #76 | Official 1254 × 1254 master for the current app's 512 px public exports, resized to 1024 × 1024. The legacy `docs/icon.png` still shows the 2026 design. |
| Wrestle | wrestlePWA | `app/Wrestleicon.png` | Real app icon | Kept | 1024 × 1024. |
| Narrative | Narrative | `public/assets/Narrative_icon.png` | Real app icon | Kept | 1024 × 1024. |
| Morpheus | morpheus-dream-archive | `src/assets/app-icon-source.png` | Real app icon | Kept | 1024 × 1024 master. The manifest icon is 512 × 512. |
| Argus | argus | `public/icons/argus-icon-512.png` | Real app icon | Kept | 512 × 512 shipped icon and 1254 × 1254 `icon_original.png` match the existing artwork. |
| HAUS | HAUS | `public/HAUS.png` | Real app icon | Kept | 1024 × 1024. |
| Flag | flag | `public/icons/app-icon.svg` | Other artwork | Replaced | Rendered the linked vector at 1024 × 1024. |
| Chef's Journal | chefs-journal | `public/icon.png` | Real app icon | Kept | 1024 × 1024. |
| Ecological Constellation | ecological-constellation | `src/assets/icon.png` | Real app icon | Kept | 1024 × 1024 source is byte-identical. The manifest icon is 512 × 512. |
| Hermes | Hermes | Official PWA icon (PR #73) | Screenshot | Replaced in PR #73 | 1024 × 1024 image included on the contact sheet. |
| Ares | Ares | none found | Screenshot | Added A placeholder | 1024 × 1024. |
| Macht | macht | `public/pwa-512x512.png` | Screenshot | Replaced | The largest configured app icon is 512 × 512. Copied at native resolution. |
| Pantheon | pantheon | `public/favicon.svg` | Screenshot | Replaced | Rendered the linked vector at 1024 × 1024. |
| LayerUp | layer-up | `public/LayerUp.png` | Screenshot | Replaced | 1024 × 1024. |
| Psi | Psi | `docs/assets/favicon.svg` | Other artwork | Replaced | Rendered the linked vector at 1024 × 1024. |
| Iris | Iris | none found | Screenshot | Added I placeholder | 1024 × 1024. |
