# AV-02/03 — character & enemy VFX acquisition (candidate)

- 2026-12-19; base PR #23 merged.
- Actual itch.io download: PVFX Foundry 1.4.0 by Studio Deimos, 50 MiB original ZIP, 20 character and 14 enemy clips, Lit/grid variant, 68 source files. All selected files matched the publisher SHA-256 checksums; sheet frame rectangles checked against image dimensions and duration positive.
- Additional 19 Kenney Particle Pack 1.1 static textures (CC0), from Tiddybub/2d-assets with Git source blob SHA verified. Useful for smooth blending; not finished animations.
- Original asset code, recipes and importers not included. See original license notices. No purchases.
- Character mappings are draft visual concepts; EN-10 trace 66 definitions used for draft state suggestions, not exact current runtime hooks. No enemy/card IDs silently fabricated. Some clips are unassigned reserves. Use latest CX-FINAL game baseline and confirm exact card/action events before linking.
- No gameplay changes, no combat rule changes, no in-game visual test yet. Do not replace the existing release. Preview at native and combat sizes, replay both regular and reduced motion, cap loops to event duration and clear on combat exit. For avatar effects keep portraits/HP/intent legible.
- Sources: https://nerijs.itch.io/pvfx-foundry ; https://kenney.nl/assets/particle-pack ; https://github.com/Tiddybub/2d-assets/tree/main/effects/particle-pack
