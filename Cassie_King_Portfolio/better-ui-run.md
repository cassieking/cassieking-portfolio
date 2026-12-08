# Better UI run

One file per UI, filled step by step (better-ui SKILL.md). `better_ui_gate.py` reads it.

## Bar

The finished products this UI is judged against, and what it takes from each.

- Cargo / Format photographer portfolios: photo-led pages where oversized display type, collage grids and overlapping captions carry the page — the model for both routes here.
- NYT visual stories / editorial features: hierarchy from weight and color, full-bleed photo moments, pull quotes that break the grid — the model for the home page's story-like experience section.
- Linear / Vercel product UI: only for component behaviour — dialogs that trap and return focus, menus that work by keyboard, one clear primary action per screen.

## Foundation

Stack: Vite 5 + React 18 + TypeScript + Tailwind 3.3.5, react-router-dom 6. Foundation installed 2026-12-06: `@radix-ui/react-dialog@^1.3.2` and `@radix-ui/react-dropdown-menu@^2.2.2` (Radix directly — no shadcn CLI, to avoid rewriting the project's Tailwind 3 setup; the audit counts `@radix-ui/react-*` as a foundation).
Audit: 0 findings, exit 0 (re-run 2026-12-06 after the lightbox/menu rewrite; before the rewrite it showed 2 findings: foundation install, hand-rolled dialog at src/Photography.tsx:293).

## 1. Library selection

Status: done

| Need | Interaction | Choice | Why |
| --- | --- | --- | --- |
| Lightbox dialog | Modal over the page; must block, trap focus, close on Escape, return focus to the photo button; arrow-key prev/next | @radix-ui/react-dialog | Focus trap, Escape and focus return built in; the hand-rolled version had no trap and no focus return |
| Mobile nav menu | Menu behind a hamburger on phones; current site hides all nav links below `sm` | @radix-ui/react-dropdown-menu | Keyboard navigation, focus return, viewport flipping; fixes a real gap (no mobile navigation at all) |
| Toasts | None — the site has no mutations or async actions | none | No toast need; Sonner not installed |
| Drawer / bottom sheet | None — no short task or filter on small screens | none | Vaul not installed (also note: Vaul's last npm release was 2024-12-14) |
| Command menu | None — two routes, no search or jump target | none | cmdk not installed |
| Animated numbers | None — no counters or stats to animate | none | NumberFlow not installed |

Evidence: `npm i @radix-ui/react-dialog @radix-ui/react-dropdown-menu` — added 41 packages, build to be re-run after the rewrite; browser click-through via browser_verify / component_check once the preview is up.

## 2. Components to contract

Status: done

Evidence:
- Photography lightbox (Radix Dialog, opened on "Seated, looking straight at the camera"): `0 fail, 0 warn, 9 pass` — dialog-named, dialog-focus-trap, dialog-escape-closes, dialog-focus-return, alertdialog-initial-focus, icon-only-buttons-named, check-setup, copy-error-tone, copy-successfully. Full notes: `~/workspace/photography-build/better-ui-checks/photo-components-final.json`.
- Home (no dialog on the page): `0 fail, 1 warn, 2 pass` — the one warn is `copy-successfully` flagging the verbatim resume bullet "...strategies that successfully drove business growth..." (Eggspectation). That is resume copy, kept verbatim per the brief; it is not a toast. Full notes: `~/workspace/photography-build/better-ui-checks/home-components-final.json`.
- Manual walk (re-created after the /tmp wipe, `~/workspace/photography-build/better-ui-checks/manual-walk.mjs`): 9/9 PASS — phone 390px: no horizontal overflow, menu button visible, menu opens with Photography item, menu navigates to /photography; desktop lightbox: opens with counter 9 / 15 on Dandelion crown, ArrowRight → 10 / 15, 2× ArrowLeft → 8 / 15, Escape closes, focus returns to the Dandelion trigger.
- Focus-return bug found and fixed during this step: Radix Dialog remembers only the last mounted `Dialog.Trigger`, so with many photo buttons focus returned to the wrong photo. Fix: `PhotoFigure` captures the actual opener (`onOpen(index, e.currentTarget)` into `openerRef`) and `Dialog.Content` uses `onCloseAutoFocus` with `preventDefault()` + `openerRef.current?.focus()`. The redundant Escape branch was removed from the lightbox keydown listener (Radix owns Escape).
- **Revision (v2, magazine) — 2026-12-06:** Photography lightbox (Radix Dialog, opened on "Dandelion crown"): `0 fail, 0 warn, 9 pass` — same 9 rules as v1, now over 53 photos. Full notes: `~/workspace/photography-build/better-ui-checks/photo-components-v2.json`.
- **Revision (v2) — home:** `0 fail, 1 warn, 2 pass` — same single `copy-successfully` warn on the verbatim Eggspectation resume bullet. Full notes: `~/workspace/photography-build/better-ui-checks/home-components-v2.json`.
- **Revision (v2) — manual walk** (`~/workspace/photography-build/better-ui-checks/manual-walk-v2.mjs`): 13/13 PASS — v1's 9 checks plus lightbox on the last photo (Autumn, counter 53 / 53), ArrowRight wraps 53 → 1 / 53, Escape closes, focus returns to the Autumn trigger.

## 3. Interface guidelines

Status: exception
Reason: the single FAIL on both routes is `no-page-errors`, and it is environmental: the sandbox headless browser cannot reach the internet (egress proxy `hatch-egress-proxy:3128` returns `ERR_TUNNEL_CONNECTION_FAILED` for fonts.googleapis.com and `pub-...r2.dev`). The only errors recorded are `Failed to load resource: net::ERR_TUNNEL_CONNECTION_FAILED` console lines — no JS exceptions. The same URLs return 200 via curl, and the live site served them fine. Nothing in the site can fix this without changing the R2 URLs (forbidden by the brief) or self-hosting fonts (rejected: font files are binary and the GitHub push path is text-only, so they could not be deployed).

Evidence:
- Home: `1 fail, 1 warn, 14 pass` — fail is `no-page-errors` (environmental, see Reason); warn is `match-visual-hit-targets` for the skip link measured 1×1 while visually hidden (correct pattern; it is ~36px tall when focused). Full notes: `~/workspace/photography-build/better-ui-checks/home-guidelines-final.json`.
- Photography: `1 fail, 1 warn, 14 pass` — same fail and same skip-link warn. Full notes: `~/workspace/photography-build/better-ui-checks/photo-guidelines-final.json`.
- Papercuts closed in this step: nav links and "Back to portfolio" given `py-1` (hit targets ≥24px); photo-break image given `aspect-video` (`no-image-caused-cls` now passes); certification names use curly apostrophes (`typographic-quotes` now passes); mobile navigation added via Radix DropdownMenu (the old nav hid all links below `sm`); `honor-prefers-reduced-motion` n/a — the site is dark-only, no light theme exists.
- Real bug found in visual review and fixed: at 390px the photography H1 "PHOTOGRAPHY" measured 450px wide in the fallback font (Anton fails to load in the sandbox) and the intro paragraph was clipped with it — the grid column sized to the H1's max-content width. Fix: H1 clamp floor lowered `3.5rem` → `2.75rem` and `min-w-0` added to the grid column; re-measured at 390px: H1 358px wide, right edge 374px, `documentElement.scrollWidth` 390, `body.scrollWidth` 392 (the 2px is the rotated marquee strip edge, clipped by `overflow-x: hidden` on html — invisible, no scroll).
- **Revision (v2, magazine) — 2026-12-06:** Home: `1 fail, 1 warn, 14 pass` — fail is `no-page-errors` (environmental, see Reason); warn is `match-visual-hit-targets` (skip link 1×1 while visually hidden + inline text links "See the photography"/"See the drinks" at 19–20px tall — body-copy links, accepted). `no-image-caused-cls` now passes. Full notes: `~/workspace/photography-build/better-ui-checks/home-guidelines-v2.json`.
- **Revision (v2) — Photography:** `1 fail, 1 warn, 14 pass` — same environmental fail; warn is only the skip link 1×1. `no-image-caused-cls` passes. Full notes: `~/workspace/photography-build/better-ui-checks/photo-guidelines-v2.json`.
- **Revision (v2) — papercuts closed in this step:** (1) hero cover, "After dark" break and autumn break images had no width/height or aspect-ratio (`no-image-caused-cls` warn on home) — added real dimensions from the R2 files (mural-red-08, star-statue-wide, autumn-leaves are all 1320×1760; the "In this issue" strip images already carry aspect classes). (2) At 390px the photography H1 "PHOTOGRAPHY" overflowed by 2px (`body.scrollWidth` 392 vs viewport 390; the fuchsia "graphy" span's right edge sat at 392px) — H1 clamp changed `clamp(2.75rem,12vw,8.5rem)` → `clamp(2.5rem,11vw,8.5rem)`; re-measured at 390px on both routes: `documentElement.scrollWidth` 390, `body.scrollWidth` 390. (3) Mobile menu scale animation grew from the menu's centre, 156px from the trigger (`motion` origin check) — added `origin-top-right` to the Radix DropdownMenu content (it is `align="end"`, so the top-right corner sits 8px below the trigger); re-probed with the menu open at 390px: `motion` PASS, 0 overlays not growing from trigger.

## 4. Polish review

Status: done

Before (old home, git HEAD build on :8470, 1280×800):
PASS focal — 0 filled accent button(s); a screen should have at most one.
FAIL spacing — 3% of spacing values off the 4px grid; 10 distinct values.
FAIL type — 8 font sizes, 1 family; heading weight 400.
FAIL color — 3 gradient element(s), 8 saturated element(s), 3 accent hue(s).
PASS content — 0 placeholder phrase(s), 0 image(s) without a source.
FAIL details — 4 radii, 16 border(s) over 1px, 3 heavy shadow layer(s), 4 icon size(s).
UNVERIFIED motion — no open menu or popover was found, so origin was not checked.

After: home (1280×800, `~/workspace/photography-build/better-ui-checks/home-after.json`):
PASS focal — 0 filled accent button(s); a screen should have at most one.
FAIL spacing — 0% of 313 spacing values are off the 4px grid; 16 distinct values. Exception: the page uses Tailwind's 4px scale throughout (0% off-grid after fixes); 16 distinct values is the scale in use across a rich editorial page, over the probe's ≤9 threshold built for dense product UI.
FAIL type — 12 font sizes, 2 families, worst card uses 4 sizes; heading weight 400, supporting text softer than heading. Exception: the oversized display-type scale is the brief (Anton headlines to 9rem + captions); Anton has only weight 400 — its design is inherently heavy, so the numeric weight check is a false positive.
FAIL color — 0 gradient element(s), 53 saturated element(s), 2 accent hue(s). Exception: the fuchsia + gold two-hue brand system is the brief (fuchsia = brand, amber/gold = Gasoline series); saturated accents are the design language, not decoration. Gradients are 0 (fixed from 3).
PASS content — 0 placeholder phrase(s), 0 image(s) without a source.
PASS details — 4 radii, 0 nested radius clash(es), 0 border(s) over 1px, 0 heavy shadow layer(s), 2 icon size(s).
UNVERIFIED motion — Durations are fine, but no open menu or popover was found, so origin was not checked. Exception: with the lightbox open the probe reports the dialog does not grow from its trigger — a full-screen modal intentionally centres and fades/scales in 150ms (under the 300ms limit); the grow-from-trigger rule is for menus/popovers, not full-screen dialogs.

After: photography (1280×800, `~/workspace/photography-build/better-ui-checks/photo-after.json`; phone 390×844, `photo-after-phone.json`):
PASS focal — 0 filled accent button(s); a screen should have at most one.
FAIL spacing — 0% of 265 spacing values are off the 4px grid; 13 distinct values. Exception: same as home — 0% off-grid, Tailwind scale across an editorial page.
FAIL type — 10 font sizes, 2 families, worst card uses 0 sizes; heading weight 400. Exception: same as home — display-type scale is the brief; Anton is single-weight 400 by design.
FAIL color — 0 gradient element(s), 21 saturated element(s), 2 accent hue(s). Exception: same as home — fuchsia + gold two-hue brand system is the brief.
PASS content — 0 placeholder phrase(s), 0 image(s) without a source.
FAIL details — 4 radii, 0 nested radius clash(es), 1 border(s) over 1px, 0 heavy shadow layer(s), 2 icon size(s). Exception: the single border over 1px is the deliberate 2px fuchsia quote bar beside the pull quote (editorial accent, not a card border). Heavy shadows are 0 and icon sizes are 2 (fixed during this step: glow alphas 0.3/0.4 → 0.25, marquee shadow blur 40 → 32, icons standardised to {16, 20} on home and {16, 24} on photography, `py-3.5`/`gap-1.5`/`mt-[0.65em]`/`py-1.5`/`mt-0.5` replaced with on-grid values, `shrink-0` added to kicker icons that flex-shrinking had squished to 11px/14px at 390px).
UNVERIFIED motion — Durations are fine, but no open menu or popover was found, so origin was not checked. Exception: same as home — full-screen lightbox intentionally centres; see the lightbox-open probe (`photo-after-open.json`: FAIL motion, 0 slow animations, 1 overlay not growing from trigger).

Phone (390×844): home details PASS, photography details FAIL only on the 2px quote bar (exception above); no horizontal overflow on either route (`documentElement.scrollWidth` 390). Screenshots reviewed against the Bar: oversized display type, photo-led collage, overlapping captions, full-bleed gold Gasoline block, rotated elements — layout/type/overflow all hold; photos themselves render as empty frames in the sandbox browser (R2 blocked by the egress proxy) and were verified separately via curl 200 + correct sizes/content-type.

Screenshots:
- desktop-light: better-ui-screenshots/home-desktop-light.png
- desktop-dark: better-ui-screenshots/home-desktop-dark.png
- phone-light: better-ui-screenshots/home-phone.png
- phone-dark: better-ui-screenshots/photo-phone.png
- (extra, not gated: home-desktop-full.png, photo-desktop-full.png, photo-lightbox-open.png, home-before.png — the site is dark-only, so light/dark renders are identical; the phone pair shows both routes at 390px)
- Revision (v2) — see "Revision — magazine (v2)" below; v2 screenshots: better-ui-screenshots/home-polish-v2.png, home-polish-menu-v2.png, photo-polish-v2.png, photo-polish-phone-v2.png, photo-polish-lightbox-v2.png

## Revision — magazine (v2)

Date: 2026-12-06. Direction from Cassie: "more photo focused... like a magazine — less blocky and forced, more seamless and effortless while still being fun." The v1 redesign (numbered skill tiles, fuchsia blocks, rotated marquee block, rigid series sections) read too blocky/dashboard-like. This revision reworks both routes toward an editorial magazine feel. Nothing was pushed or deployed; live site is still the pre-redesign version (Worker v9, commit `bccd5d3`).

### What changed

- **Type pairing:** Playfair Display (Google Fonts, ital 400/500/600) added to the `index.html` font link; `tailwind.config.js` gains a `serif` family (`"Playfair Display", Georgia, serif`). Anton stays the display face; Playfair carries cover lines, chapter kickers, cutlines, drop caps and pull quotes. No new binary assets — the font loads from Google Fonts, same as Anton.
- **Home:** magazine-cover hero — full-bleed mural-red-08 (smiling red-scarf portrait) with gradient scrim, giant "CASSIE KING." masthead, serif-italic cover line "Run the room. Shoot the night."; "In this issue" contents strip (4 linked photos with serif captions: mural-red-01, pink-cocktail, milky-way, fifth-ave-duo-1); ticker restyled to a thin hairline folio line (`Marquee` gains an optional `small` prop — smaller type, `py-2`, no rotated block); About with the braids photo as a cutline figure (no overlapping card/rotation); Skills as an "index" list (serif-italic 01–08 numerals, hairline rules, no tiles/fills); Experience as a feature story (serif-italic year dateline, small-caps dates, "Now" pill for Fogo de Chao instead of the fuchsia block, no giant outlined years) plus an espresso-martini figure with cutline at the end; "After dark" break now uses star-statue-wide with a serif-italic pull line; Credentials as two hairline-ruled columns (no filled panels); autumn-leaves full-bleed quiet break ("The quiet after the rush.") before contact; giant "LET'S TALK." contact kept. All resume facts verbatim.
- **Photography:** 11 chapters, **53 photos** (15 existing + 38 new), lightbox covers all 53. Series in order: 01 Daylight (3, existing), 02 Gasoline (3 + dark video feature, outline amber button, link-out only), 03 King Photography (3), 04 Peek (3), 05 Drawn & painted (pencil-sketch + digital-portrait in a full-bleed cream `#f5f1e8` band, "Drawn, not shot."), 06 Mural (11 red-scarf portraits; mural-red-04 as the page cover bleed figure; staggered pairs), 07 Behind the Bar (7 drinks; espresso-martini bleed opener; lime+lavender, pink+hamsa pairs; blueberry-smash-duo + pink-flower-cocktail 7/5 split; tall 1290×2796 shots use exact `aspect-[1290/2796]`), 08 City Nights (7: star-statue-wide bleed opener; star-close+saint, smoke+locs, pearl-night+pearl-close), 09 Street (7: city-couple bleed opener; sabrett pair; street-duo+best-friends; fifth-ave pair), 10 Night Sky (6: milky-way + staley-arch bleeds; bokeh pair; red-light pair, 4:3), 11 Autumn (autumn-leaves bleed close). PhotoFigure v2: square corners, no overlapping caption card — cutline below a hairline rule (serif-italic title + gray caption), `bleed` prop (full-width image, caption in max-w-6xl container), `tone="light"` for the cream band, `eager` prop for above-fold figures. ChapterHeading: serif-italic "Chapter NN — …" kicker, Anton title, drop-cap blurb (`.drop-cap::first-letter` in `index.css`, Playfair 3.4em, fuchsia). Portrait photos used as wide bleeds use `object-[center_25%]`/`object-[center_30%]` so faces survive the crop; home cover uses `object-[center_20%]`.
- **Unchanged:** all resume facts verbatim; Gasoline video link-out; Radix Dialog lightbox mechanics (counter, arrows, Escape, backdrop close, opener focus return — global index now via `allPhotos.indexOf(photo)`); mobile menu (Radix DropdownMenu); SPA fallback in `wrangler.toml`; no new libraries (`ui_library_audit.py` re-run 2026-12-06: 0 findings). Files changed (all text, all already in the push manifests): `index.html`, `tailwind.config.js`, `src/index.css`, `src/App.tsx`, `src/Photography.tsx`, `src/components/Marquee.tsx`, `better-ui-run.md` (this file). No new files — push manifests `~/workspace/photography-build/paths-text.txt` and `paths.txt` unchanged (11 text paths).

### Build

`npm run build` passes: `dist/assets/index-D2GqVDRN.js` 316.25 kB (gzip 99.60 kB), CSS 25.18 kB (gzip 5.51 kB). Bundle contains all 53 distinct photo filenames (verified by grep over the built JS) plus the Gasoline link; `dist/index.html` contains the Playfair font link. Preview server on localhost:8471 serves the new build (200 on both routes).

### Gate checkers (v2)

- Components: home `0 fail, 1 warn, 2 pass`; photography + lightbox `0 fail, 0 warn, 9 pass`. See §2.
- Guidelines: home `1 fail, 1 warn, 14 pass`; photography `1 fail, 1 warn, 14 pass`. The single fail on both routes is `no-page-errors`, same environmental exception as v1 (sandbox browser cannot reach the internet; only `Failed to load resource: net::ERR_TUNNEL_CONNECTION_FAILED` lines, zero JS exceptions). See §3. Overflow: `overflowX: 0` on desktop-light, desktop-dark and phone for both routes; `documentElement.scrollWidth` = `body.scrollWidth` = viewport width at 390px and 1280px on both routes.
- Manual walk: 13/13 PASS (see §2). Lightbox verified end-to-end over 53 photos: Dandelion 9 / 53, ArrowRight → 10 / 53, 2× ArrowLeft → 8 / 53, Autumn 53 / 53, ArrowRight wraps → 1 / 53, Escape closes, focus returns to the trigger in both cases.
- Polish review (v2, `~/workspace/photography-build/better-ui-checks/`):
  - Home 1280×800 (`home-polish-v2.json`): PASS focal, PASS content; FAIL spacing (2% off-grid; 17 distinct values — Tailwind 4px scale across an editorial page, over the probe's ≤9 threshold built for dense product UI); FAIL type (12 sizes, 3 families — Anton + Playfair + Inter is the deliberate editorial pairing; Anton is single-weight 400 by design); FAIL color (1 gradient = hero cover scrim, 87 saturated elements, 2 accent hues — fuchsia + amber/gold two-hue brand system is the brief); FAIL details (1 radius, 3 icon sizes — icon sizes {16, 20, 24} across nav/content/lightbox, accepted); motion UNVERIFIED with no overlay open, PASS when the menu is open at 390px (`home-polish-menu-v2.json`: 0 slow animations, 0 overlays not growing from trigger; the menu `origin-top-right` fix above).
  - Photography 1280×800 (`photo-polish-v2.json`): PASS focal, PASS content; FAIL spacing (0% off-grid, 13 distinct values — same exception as home); FAIL type (10 sizes, 3 families — same editorial-pairing exception); FAIL color (23 saturated, 2 hues — same brand-system exception); FAIL details (2 radii, 1 border over 1px = the deliberate 2px fuchsia quote bar, 2 icon sizes); motion FAIL with the lightbox open (`photo-polish-lightbox-v2.json`: 0 slow animations, 1 overlay not growing from trigger, origin 755px from trigger) — exception, same as v1: a full-screen dialog intentionally centres and fades/scales in 150ms; the grow-from-trigger rule is for menus/popovers, not full-screen dialogs.
  - Photography 390×844 (`photo-polish-phone-v2.json`, re-run after the H1 fix): PASS focal, PASS content; same spacing/type/color/details exceptions as desktop; layout `horizontalOverflow: false`, `overflowingElements: []` (the H1 fix cleared the one flagged span); motion UNVERIFIED with no overlay open.
  - Layout note: the home 1280px probe lists the marquee's inner spans as "overflowing elements" — expected; the marquee track is intentionally wider than the viewport inside an `overflow-hidden` container.
- Screenshots: better-ui-screenshots/home-polish-v2.png, home-polish-menu-v2.png, photo-polish-v2.png, photo-polish-phone-v2.png, photo-polish-lightbox-v2.png (layout only — photos and Google Fonts render as empty frames in the sandbox browser because R2/fonts are blocked by the egress proxy; photo delivery was verified separately via curl 200 + exact sizes/content-type, and on the live v1 site).
- Gate (`better_ui_gate.py` on this project, 2026-12-06): 10 ok, 1 RED — step 3 guidelines checker, same environmental exception as v1. Step 4 polish: "all seven questions pass or carry an exception".

## Revision — captions trimmed + collage (v3)

Date: 2026-12-06. Two rounds of direction from Cassie, folded into one revision. (1) "I like it — remove all the captions from the photos, one or two words is fine but we have too many." (2) "It's still too blocky — feel free to put images on top of each other. You don't have to keep certain images together. I like having a specific drink section but I wanna see some near my resume." Nothing was pushed or deployed; live site is still the pre-redesign version (Worker v9, commit `bccd5d3`).

### What changed — captions

- **Photography:** the `Photo` type lost `title` and `caption` entirely (all 53 sentence captions deleted); it now carries only `src`, `alt` (screen-reader text, invisible) and an optional 1–2 word `label`. `PhotoFigure` renders a figcaption only when a label exists — a tiny uppercase folio label, no hairline rule, no serif title, no gray sentence. Exactly **12 labels remain**, one on each chapter lead: cover "Mural", Ch 01 "They / Them", Ch 02 "Gasoline", Ch 03 "King Photography", Ch 04 "Peek", Ch 05 "Sketchbook", Ch 06 "Mural", Ch 07 "The Bar", Ch 08 "City Nights", Ch 09 "Street", Ch 10 "Night Sky", Ch 11 "Autumn". The stray "Same hat, same afternoon — colour / black & white" line under the straw-hat pair was removed. Chapter headings, chapter blurbs, the Daylight pull quote and the Gasoline video feature text are untouched (they are section copy, not photo captions).
- **Lightbox:** the visible caption line under the photo is gone; the counter is now just "9 / 53" (no title after it). Screen-reader-only `Dialog.Title`/`Description` now use the photo's `alt` text. Photo buttons' aria-label is the generic "View photo full screen" (alt text still describes each photo).
- **Home:** the "In this issue" strip lost its `note` sentences and hairline-rule cutlines — each item keeps only its 1–2 word label ("Mural", "The Bar", "Night Sky", "Fifth Avenue") as a small folio label. The braids figure and espresso-martini figure lost their figcaptions entirely (including the "See the photography" / "See the drinks" inline links, which duplicated the nav). The two new drink figures below carry a "The Bar" folio label each. Cover line, section copy, pull lines and the autumn-break line are untouched.

### What changed — collage + remix

- **Overlaps (Photography):** the second figure of every pair now pulls left over its neighbour (`md:-ml-12` in 12-col grids, `md:-ml-14` in 2-col grids), tilted `rotate-1` / `-rotate-1`, `relative z-10` so it sits on top — 22 figures in all, one per pair across all 11 chapters. Bleed figures are not rotated (a full-width rotated image would spill past the viewport). Overlaps are desktop-and-up for the negative margins (`md:`/`sm:` prefixes); rotations are 1° everywhere, inside the page padding at 390px.
- **Overlaps (Home):** a rotated white-bordered polaroid of the Fifth Avenue taxi shot tapes over the cover hero's bottom edge (right-aligned, `-mt-6` mobile / `md:-mt-20`); a red-light-wave polaroid tapes over the "After dark" break's bottom edge (left-aligned); the "In this issue" strip items alternate `rotate-1` / `-rotate-1`, overlap horizontally on desktop (`lg:-ml-10`) and stagger vertically on mobile (`max-lg:-mt-8` on the second row); the braids figure gains a small rotated dandelion-crown photo overlapping its bottom-right corner. All overlaps sit over empty section padding or other photos — never over text.
- **Remix:** series groupings are no longer sacred — 4 swaps (8 photos) across chapters, with orientation-appropriate crops at the new slots: mural-red-10 (street profile, white car) ↔ street-duo (neon street portrait); mural-red-07 (red-scarf portrait) ↔ red-light-arcs; locs-night ↔ fifth-ave-duo-1; smoke-balcony ↔ bokeh-night. Untouched: Gasoline (3, with the video feature), King Photography (3), Peek (3), Drawn & painted (2), Behind the Bar (7), Autumn (1), Daylight (3). Chapter blurbs for Mural, City Nights, Street and Night Sky were rewritten to match the new mixes; chapter titles kept. All 53 photos still present exactly once; lightbox order follows the arrays, so indices shift only for the swapped photos (Dandelion stays 9/53, Autumn stays 53/53).
- **Drinks near the resume (Home):** 3 drinks now sit alongside the hospitality story — espresso-martini still closes the Experience feature story (pulled up `-mt-6` over the last job's padding); a rotated lavender-drink figure overlaps the bottom of the Skills index (`-mt-10` / `md:-mt-16`, right-aligned, "The Bar" label); a rotated hamsa-flower-cocktail figure overlaps the bottom of the Credentials columns (`-mt-8` / `md:-mt-12`, left-aligned, "The Bar" label). The full 7-drink Behind the Bar chapter on /photography is unchanged.
- **Unchanged:** all resume facts verbatim; Gasoline video link-out; Radix Dialog lightbox mechanics (counter, arrows, Escape, backdrop close, opener focus return); mobile menu; SPA fallback; no new libraries (`ui_library_audit.py` re-run below: 0 findings). Files changed (all text, all already in the push manifests): `src/App.tsx`, `src/Photography.tsx`, `better-ui-run.md` (this file). No new files — push manifests `~/workspace/photography-build/paths-text.txt` and `paths.txt` unchanged (11 text paths).

### Build

`npm run build` passes: `dist/assets/index-CoW65U-H.js` 312.95 kB (gzip 98.56 kB), CSS 26.98 kB (gzip 5.75 kB). All 53 distinct photo filenames verified present in the built bundle. Preview server on localhost:8471 serves the new build (200 on both routes).

### Gate checkers (v3)

- Components: home `0 fail, 1 warn, 2 pass`; photography + lightbox `0 fail, 0 warn, 9 pass`. See §2.
- Guidelines: home `1 fail, 1 warn, 14 pass`; photography `1 fail, 1 warn, 14 pass`. The single fail on both routes is `no-page-errors`, same environmental exception as v1/v2 (sandbox browser cannot reach the internet; only `Failed to load resource: net::ERR_TUNNEL_CONNECTION_FAILED` lines, zero JS exceptions). Warns: skip link 1×1 while visually hidden (correct pattern) + home's "All photography" inline link at 20px tall (body-copy link, accepted). `no-image-caused-cls` passes on both routes, including the new collage images (all carry aspect classes). See §3.
- Manual walk: 22/22 PASS (`~/workspace/photography-build/better-ui-checks/manual-walk-v3.mjs`) — phone 390px: no horizontal overflow on either route, menu opens and navigates, home has 0 figcaptions / 4 issue labels + 2 "The Bar" labels / all 5 collage+drink images present / no removed caption sentences, photography has exactly 12 figcaptions; desktop lightbox: underlying overlapped photo opens (1/53, focus returns), overlapping photo opens (2/53), Dandelion 9/53 → 10/53 → 8/53, Escape closes, focus returns, Autumn 53/53 wraps to 1/53, focus returns. (One walk check initially failed on a too-broad probe string — "Red oak leaves, lit from behind" also appears in the Chapter 11 intro blurb, which Cassie asked to keep; the probe was corrected to a caption-only string and the walk re-ran 22/22.)
- Polish review (v3, `~/workspace/photography-build/better-ui-checks/`):
  - Home 1280×800 (`home-polish-v3.json`): PASS focal, PASS content; FAIL spacing (2% off-grid; 17 distinct values — Tailwind 4px scale across an editorial page, over the probe's ≤9 threshold built for dense product UI); FAIL type (12 sizes, 3 families — Anton + Playfair + Inter is the deliberate editorial pairing; Anton is single-weight 400 by design); FAIL color (1 gradient = hero cover scrim, 85 saturated elements, 2 accent hues — fuchsia + amber/gold two-hue brand system is the brief); FAIL details (2 radii, 0 nested radius clashes, 12 borders over 1px, 3 icon sizes) — the 12 borders are the deliberate 4px white polaroid frames (3 cards × 4 sides), not card borders; icon sizes {16, 20, 24} across nav/content/lightbox, accepted; motion UNVERIFIED with no overlay open.
  - Photography 1280×800 (`photo-polish-v3.json`): PASS focal, PASS content; FAIL spacing (0% off-grid, 13 distinct values — same exception as home); FAIL type (10 sizes, 3 families — same editorial-pairing exception); FAIL color (23 saturated, 2 hues — same brand-system exception); FAIL details (2 radii, 1 border over 1px = the deliberate 2px fuchsia quote bar, 2 icon sizes); motion UNVERIFIED with no overlay open.
  - Photography 390×844 (`photo-polish-phone-v3.json`): PASS focal, PASS content; same spacing/type/color/details exceptions as desktop (3 icon sizes at phone width — {16, 20, 24} set, accepted); layout `horizontalOverflow: false`, `overflowingElements: []`; motion UNVERIFIED with no overlay open.
  - Home menu open at 390px (`home-polish-menu-v3.json`): same spacing/type/color exceptions; details (3 radii, 6 nested radius clashes, 12 borders over 1px) — the 6 nested radius clashes are pre-existing from v2 (identical count with the menu open; they come from the rounded-xl menu holding rounded-lg items) and the 12 borders are the polaroid frames; motion PASS, 0 overlays not growing from trigger.
  - Photography lightbox open (`photo-polish-lightbox-v3.json`): same exceptions as desktop; motion FAIL (0 slow animations, 1 overlay not growing from trigger) — exception, same as v1/v2: a full-screen dialog intentionally centres and fades/scales in 150ms; the grow-from-trigger rule is for menus/popovers, not full-screen dialogs.
  - Papercut fixed during this step: the three white-bordered polaroid cards initially flagged nested radius clashes on desktop (square image corners inside the rounded-md frame) — added `overflow-hidden` to the frames; desktop home probe re-run after the fix: 0 nested radius clashes.
  - Layout note: the home 1280px probe lists the marquee's inner spans as "overflowing elements" — expected; the marquee track is intentionally wider than the viewport inside an `overflow-hidden` container.
- Screenshots: better-ui-screenshots/home-polish-v3.png, home-polish-menu-v3.png, home-polish-phone-v3.png, photo-polish-v3.png, photo-polish-phone-v3.png, photo-polish-lightbox-v3.png (layout only — photos and Google Fonts render as empty frames in the sandbox browser because R2/fonts are blocked by the egress proxy; photo delivery was verified separately via curl 200 + exact sizes/content-type, and on the live v1 site).
- Gate (`better_ui_gate.py` on this project, 2026-12-06): 10 ok, 1 RED — step 3 guidelines checker, same environmental exception as v1/v2. Step 4 polish: "all seven questions pass or carry an exception".

## Revert to v2 — 2026-12-06

Cassie preferred the v2 magazine version over v3, so the v3 caption-trim / collage / remix revision was fully reversed in the local clone. Nothing was pushed or deployed; the live site is still the pre-redesign version (Worker v9, commit `bccd5d3`).

### What was reversed

- **Photography:** all 53 sentence captions restored (serif-italic title + gray caption under a hairline rule); `Photo` type is `{src, alt, title, caption}` again, no `label`. The 4 chapter swaps were undone (mural-red-10 ↔ street-duo, mural-red-07 ↔ red-light-arcs, locs-night ↔ fifth-ave-duo-1, smoke-balcony ↔ bokeh-night) and the Mural, City Nights, Street and Night Sky blurbs restored to their v2 wording. All 22 overlap/tilt classes (`-ml-12`/`-ml-14`, `rotate-1`/`-rotate-1`, `relative z-10`) removed; the "Same hat, same afternoon — colour / black & white" line under the straw-hat pair is back. Lightbox counter is again "9 / 53 — Dandelion crown" (title after the counter), the visible caption line under the photo is back, and screen-reader Title/Description use `title`/`caption` again.
- **Home:** "In this issue" strip restored to v2 (serif labels + `note` sentences under hairline rules, no tilts/overlaps); the braids and espresso-martini figcaptions are back, including the "See the photography" / "See the drinks" links. The two polaroids (Fifth Avenue taxi over the cover, red-light-wave over the "After dark" break), the dandelion overlap on the braids figure, and the lavender-drink and hamsa-flower-cocktail figures by Skills/Credentials were removed. `PHOTOS` is back to 5 keys (cover, braids, espresso, starWide, autumn).

### Verification — byte-exact revert

- `npm run build` passes. The rebuilt bundle is **byte-identical to the v2 bundle**: `dist/assets/index-D2GqVDRN.js` 316.25 kB (gzip 99.60 kB), md5 `136b8534b3ffe882fffa2f9473cfc2d5`, matching the saved v2 bundle exactly; CSS is again `index-BfVF5JX1.css` 25.18 kB (md5 `57c115b9b453d7f30a3b5bd3c35d06a3`, same as the v2 preview upload). The revert was reconstructed from the v2 bundle's string literals (all 53 photo objects, chapter blurbs, issue notes, figcaptions, lightbox strings) and all 53 PhotoFigure call sites were diffed against the v2 bundle's props — no differences remain.
- Manual walk (v2 script, `~/workspace/photography-build/better-ui-checks/manual-walk-v2.mjs`): **13/13 PASS** — phone 390px no horizontal overflow, menu opens and navigates, lightbox 9/53 → 10/53 → 8/53, Escape closes, focus returns, Autumn 53/53 wraps to 1/53, focus returns. Extra overflow probe: `scrollWidth` = viewport width at 390px and 1280px on both routes.
- Gate (`better_ui_gate.py` on this project, 2026-12-06): **10 ok, 1 RED** — step 3 guidelines checker, the same environmental exception as v1/v2 (sandbox browser cannot reach the internet; zero JS exceptions). Step 4 polish: "all seven questions pass or carry an exception". Identical to the v2 gate result, as expected for a byte-identical build.
- Push manifests `~/workspace/photography-build/paths-text.txt` and `paths.txt` unchanged (11 text paths). Files changed by the revert: `src/App.tsx`, `src/Photography.tsx`, `better-ui-run.md` (this file). No new files, no binaries.

## Deep links + captions in Cassie's voice — 2026-12-07

Two pieces of feedback from Cassie, folded into one local revision. Nothing was pushed or deployed; the live site is still the v2 magazine version (Worker version from commit `3efbd52a`).

### 1. Deep links — home links now land on the right chapter

Cassie: "When you click on certain sections, like see more drinks, it takes you to the top of the photos page not to the specific subsection with cocktails." Root cause: every home link to /photography was a plain `to="/photography"` even though the chapters already had heading ids and `ScrollToHash` in App.tsx already scrolled to `document.querySelector(hash)` on route/hash change. The mechanism existed; the links just didn't use it.

- "See the drinks" (espresso-martini figcaption, Experience) → `/photography#series-bar`.
- "See the photography" (braids figcaption, About) → `/photography#series-daylight` (the braids photo is Chapter 01).
- "In this issue" strip: each item now carries its own chapter link (`to` field on ISSUE_PHOTOS) — mural-red-01 → `#series-mural`, pink-cocktail → `#series-bar`, milky-way → `#series-night-sky`, fifth-ave-duo-1 → `#series-street`.
- Left plain `/photography` (top of page is correct): "All photography", nav Photography links (desktop + mobile menu), cover "Photography" link, and the "After dark" section's "See the photography" button (a general CTA, not tied to one chapter).
- `scroll-mt-24` added to the photography chapter headings (the `ChapterHeading` h2 and the Chapter 05 drawn heading) so a hash jump lands with the chapter title visible below the sticky nav — same margin the home sections already use. No change to `ScrollToHash` was needed: it fires after render, the headings exist by then, and no retry/guard was required.
- Walk note: the first walk run measured two far-down chapters mid-scroll (Night Sky top=505px, Street top=462px) because `scrollIntoView({behavior:'smooth'})` was still animating at the fixed 1200ms wait. The walk now polls until `window.scrollY` is stable before measuring; every heading then lands at exactly top=96px (the scroll-mt-24 offset).

### 2. Captions rewritten — plain, like Cassie would say them

Cassie: "I also feel like some of the captions on the photo are too descriptive, and sound a lil too forced and like ai." All 53 photo captions (serif-italic title + gray caption under each figure) were rewritten shorter and plainer: no purple adjectives, no narrating what's plainly visible, no em-dash flourishes, no "gallery placard" lines. A caption now names the moment in a few words to one short line. The lightbox caption line and counter title use the same rewritten text automatically (they read `title`/`caption`). The two home figcaptions were rewritten the same way. Eight chapter intro blurbs that read the same forced way were trimmed to their first plain sentence (Ch 01, 03, 04, 05, 06, 07, 08, 11); Ch 02, 09, 10 blurbs, the Daylight pull quote, and the Gasoline video feature were left alone. Alt text (screen-reader descriptions) untouched. No photos, order, chapters, or lightbox mechanics changed; resume facts verbatim.

Before → after (a few):
- Dandelion crown: "A pink dress, a jeweled crown, and the loudest laugh of the day." → "She would not stop laughing."
- Braids close-up: "The detail shot — light through the leaves, braids doing the talking." → "Close enough to see the braids."
- Espresso martini: "Caramel drizzle, three beans, and a perfect foam — made on shift." → "Made on shift. Three beans, always."
- Mural 11: "The mural doing the talking." → "Let the wall talk."
- Ivy peek: "Half-hidden by ivy. One eye, a black mask, and the feeling of being found." → "Found you."
- Blueberry Smash: "The receipt says Blueberry Smash — one pink, one gold, both on the bar." → "One pink, one gold."
- Home braids figcaption: "Daylight, dappled light, braids." + "Shot around San Antonio — the same eye I bring to a dining room, pointed at a person." → "Braids in the sun." + "Shot around San Antonio."
- Home espresso figcaption: "An espresso martini, made on shift — caramel drizzle, three beans, and a perfect foam. The bar is where the night is made." → "Made on shift. Three beans, always."

Side effect worth knowing: the built CSS shrank 25.18 kB → 24.90 kB because the old straw-hat-bw caption contained the word "shadow", which Tailwind's content scanner had picked up as the `.shadow` utility. That utility was never applied to any element, so dropping it changes nothing visually.

### Build

`npm run build` passes: `dist/assets/index-npG3LEgO.js` 313.71 kB (gzip 98.79 kB), CSS `index-C0CNhaPP.css` 24.90 kB (gzip 5.47 kB). All 53 photo filenames verified present in the built bundle; all five hash strings (`series-bar`, `series-daylight`, `series-mural`, `series-night-sky`, `series-street`) present; no old caption phrases remain in the bundle (checked: "dappled light", "feeling of being found", "loudest laugh of the day", "the wall disappeared" — all gone). Preview server on localhost:8471 serves the new build (200 on both routes).

### Gate checkers (deep-link + captions revision)

- Components: home `0 fail, 1 warn, 2 pass`; photography + lightbox `0 fail, 0 warn, 9 pass`. See §2.
- Guidelines: home `1 fail, 1 warn, 14 pass`; photography `1 fail, 1 warn, 14 pass`. The single fail on both routes is `no-page-errors`, same environmental exception as v1/v2/v3 (sandbox browser cannot reach the internet — `ERR_TUNNEL_CONNECTION_FAILED` for Google Fonts/R2 — plus one 404 for `/favicon.ico`, which the preview server doesn't serve; the live site serves a favicon, and the project has no favicon file. Zero JS exceptions). Warns: skip link 1×1 while visually hidden (correct pattern) + home's inline links under 24px tall (body-copy links, accepted). `no-image-caused-cls` passes on both routes. See §3.
- Manual walk: **21/21 PASS** (`~/workspace/photography-build/better-ui-checks/manual-walk-dl.mjs`) — desktop: "See the drinks" → `#series-bar` with the Behind the Bar heading in view (top=96px); "See the photography" → `#series-daylight`; issue mural → `#series-mural`; issue drinks → `#series-bar`; issue night sky → `#series-night-sky`; issue fifth ave → `#series-street`; "All photography" → plain `/photography` at scrollY=0; direct load `/photography#series-bar` lands on the chapter; nav Photography from a hash returns to plain `/photography` at top. Phone 390px: no horizontal overflow on either route; "See the drinks" → `#series-bar` heading in view (top=96px).
- Polish review (`~/workspace/photography-build/better-ui-checks/`, `-dl` files):
  - Home 1280×800 (`home-polish-dl.json`): PASS focal, PASS content; FAIL spacing (2% off-grid, 17 distinct values — Tailwind 4px scale, same exception as v2); FAIL type (12 sizes, 3 families — Anton + Playfair + Inter editorial pairing); FAIL color (1 gradient = hero cover scrim, 83 saturated elements, 2 accent hues — fuchsia + amber/gold brand system); FAIL details (1 radii, 0 nested clashes, 3 icon sizes {16, 20, 24}, accepted); motion UNVERIFIED with no overlay open.
  - Home 390×844 (`home-polish-phone-dl.json`): PASS focal, PASS content; same spacing/type/color/details exceptions (11 sizes, 16 distinct spacing values at phone width); layout `horizontalOverflow: false`; motion UNVERIFIED.
  - Home menu open at 390px (`home-polish-menu-dl.json`): same exceptions; motion PASS, 0 overlays not growing from trigger.
  - Photography 1280×800 (`photo-polish-dl.json`): PASS focal, PASS content; FAIL spacing (0% off-grid, 13 distinct values — same exception); FAIL type (9 sizes, 3 families — same editorial-pairing exception); FAIL color (19 saturated, 2 hues — same brand-system exception); FAIL details (2 radii, 1 border over 1px = the deliberate 2px fuchsia quote bar, 2 icon sizes); motion UNVERIFIED.
  - Photography 390×844 (`photo-polish-phone-dl.json`): PASS focal, PASS content; same exceptions (12 distinct spacing values at phone width); layout `horizontalOverflow: false`; motion UNVERIFIED.
  - Photography lightbox open (`photo-polish-lightbox-dl.json`): same exceptions; motion FAIL (0 slow animations, 1 overlay not growing from trigger) — exception, same as v1/v2: a full-screen dialog intentionally centres and fades/scales in 150ms; the grow-from-trigger rule is for menus/popovers, not full-screen dialogs.
  - Layout note: the home 1280px probe lists the marquee's inner spans as "overflowing elements" — expected; the marquee track is intentionally wider than the viewport inside an `overflow-hidden` container.
- Screenshots: better-ui-screenshots/home-polish-dl.png, home-polish-menu-dl.png, home-polish-phone-dl.png, photo-polish-dl.png, photo-polish-phone-dl.png, photo-polish-lightbox-dl.png (layout only — photos and Google Fonts render as empty frames in the sandbox browser because R2/fonts are blocked by the egress proxy; photo delivery was verified separately via curl 200 + exact sizes/content-type, and on the live v2 site).
- Gate (`better_ui_gate.py` on this project, 2026-12-07): **10 ok, 1 RED** — step 3 guidelines checker, same environmental exception as v1/v2/v3. Step 4 polish: "all seven questions pass or carry an exception".
- Push manifests `~/workspace/photography-build/paths-text.txt` and `paths.txt` unchanged (11 text paths). Files changed by this revision: `src/App.tsx`, `src/Photography.tsx`, `better-ui-run.md` (this file). No new files, no binaries. Playwright for the browser checks was installed into `/tmp/dl-check` (ephemeral; `playwright` + `playwright-core` 1.65.2) using the cached Chromium 1255 binary — the project itself was not modified to add it.
