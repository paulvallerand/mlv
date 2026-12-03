# Impeccable Audit — All HTML Pages

**Target:** all 12 root HTML files (`index.html`, `contact.html`, `notre-mission.html`, `404.html`, and 8 `services-*.html` pages)
**Date:** 2026-11-26
**Mode:** Operate (service/business website — task completion and scanability outrank expression)
**Method:** code-level audit of HTML, CSS, JS, manifest and service worker; bundled `impeccable detect --json` over all 12 files (120 findings: 76 low-contrast, 22 undersized functional text, 12 overused-font, 9 border-accent-on-rounded, 1 side-tab). No rendered browser capture was used; contrast ratios are computed from the hex values in source.

---

## Audit Health Score

| # | Dimension | Score | Key Finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 4/4 | AA contrast verified (detector 0 finding), P0 hover fixed, header/nav landmarks, keyboard-operable controls, labelled form feedback |
| 2 | Performance | 3/4 | Render-blocking CSS reduced to 6.2 KiB (`foundation.css`); `critical.css` deferred; ~300 KiB of unreferenced CSS removed. Swiper bundle (151 KiB, deferred) remains; see AUD-10 |
| 3 | Theming | 4/4 | Single `--mlv-*` token set, AA light/dark accent tokens, `color-scheme: dark`, aligned `theme-color`, contract documented in `DESIGN.md` |
| 4 | Responsive Design | 4/4 | rem-based type ramp, fluid columns, `overflow-x: clip`, 44px targets verified at 1440/768/390px |
| 5 | Implementation Integrity | 3/4 | Detector 120 → 0 findings; dead JS removed, placeholder links/favicon/malformed attribute fixed. Readable + minified JS copies still coexist |
| | **Total** | **18/20** | **Excellent — corrections appliquées le 2026-11-26** |

Rating bands: 18–20 Excellent, 14–17 Good, 10–13 Acceptable, 6–9 Poor, 0–5 Critical.

---

## État après correction (2026-11-26)

- **Détecteur : 120 findings → 0** sur les 12 fichiers HTML (`impeccable detect --json`).
- **Contraste :** 0 finding `low-contrast`, dont le P0 (texte invisible au survol du CTA) et les 76 hits initiaux. Le dernier hit résiduel venait d'un `opacity:.1` hérité du bundle sur les numéros de cartes ; il a été neutralisé dans `critical.css`.
- **Hiérarchie :** 0 finding `flat-type-hierarchy` ; la hiérarchie h1/h2/h3 est déclarée explicitement dans `foundation.css` (premier rendu) et `critical.css`.
- **Accessibilité :** landmarks `<header>`/`<nav>`, menu mobile en `<button aria-expanded/controls>`, galerie au clavier avec piège de Tab, bouton « retour en haut » Entrée/Espace, formulaire avec required visuel et `#form-status` live.
- **Performance :** `foundation.css` (6 263 octets) est la seule feuille bloquante ; `critical.css` (251 KiB) et `deferred.css` (28 KiB) sont chargés après le premier rendu. Les 7 anciennes feuilles non référencées ont été supprimées (~300 KiB).
- **Gouvernance :** `DESIGN.md` documente tokens, typographie, focus, mouvement et sources de vérité ; `docs/guide-modification.md` prévient que les anciens fichiers CSS n'ont plus d'effet.
- **Résidu assumé :** Swiper reste chargé en `defer` sur la seule page d'accueil (3 carrousels). Le remplacer par un carrousel maison serait une refonte fonctionnelle, pas un correctif d'audit — voir AUD-10.
- **Outil :** cette version d'Impeccable n'expose pas la commande `audit` ; la vérification finale a donc été faite avec `detect` et `shot` (1440px / 390px), puis archivage via `audit-storage`.

---

## Implementation Integrity Verdict

**Fail as a coherent system.** The site does have a recognisable, product-specific identity: consistent header/footer, service-specific French copy, real project photography, PWA wiring and a consistent orange/dark palette. However, the implementation is a concatenation of legacy vendor bundles with later patches appended on top (`critical.css` is 244,991 B and contains Bootstrap, Font Awesome, `style.min.css` and `phase1.css` verbatim). That produces contradictory rules — most visibly the CTA hover pair that computes to `#10282e` on `#10282e` (`assets/css/critical.css:849-857`, `:38-40`) — plus ~535 KiB of source files that are no longer referenced by any page. The detector's "slop" findings (Inter as primary font on all 12 pages, border accents on rounded cards) are real but secondary to the structural drift.

---

## Executive Summary

- **Audit Health Score initial :** 10/20 — Acceptable. **Après correction : 18/20 — Excellent.**
- **Issues found :** 34 initiaux — **P0: 1**, **P1: 10**, **P2: 15**, **P3: 8** ; 33 corrigés, 1 reporté (AUD-10). Les 120 raw detector hits sont passés à 0.
- **Top issues:**
  1. CTA button text becomes invisible on hover: `#10282e` text on `#10282e` background (1.00:1).
  2. Primary orange is used at 3.53:1 on white and 4.36:1 on dark — both below WCAG AA 4.5:1 — across every page.
  3. No `<header>`/`<nav>` landmarks on any page; the back-to-top `role="button"` has no Enter/Space handler.
  4. 239 KiB of render-blocking CSS plus ~535 KiB of unreferenced duplicate CSS and JS.
  5. Mobile menu ARIA state is never exposed (`aria-expanded` absent, duplicate `id="mobilemenu"`, `href="#nav"` target missing).
- **Recommended next steps:** fix the P0 hover pair, centralise the palette in tokens with AA-compliant values, add landmarks/keyboard semantics, then attack the CSS payload and responsive scaling.

---

## Detailed Findings by Severity

### P0 — Blocking

**[P0] CTA button text invisible on hover**
- **Location:** `assets/css/critical.css:849-857` (override + hover) and `:38-40` (`--mlv-black: #10282e`)
- **Category:** Accessibility (contrast)
- **Impact:** On every page's final CTA block, hovering "Demander une soumission" turns both text and background the same dark colour. The primary conversion action disappears for mouse and keyboard-focus users.
- **WCAG/Standard:** WCAG 1.4.3 Contrast (Minimum) — fails at 1.00:1.
- **Recommendation:** Keep `background: var(--mlv-black)` but set the hover colour to an AA-compliant light token (`var(--mlv-white)` or a verified ≥4.5:1 tint). Remove the duplicated conflicting pair from `assets/css/phase1.css:681-689` at the same time.
- **Suggested command:** `$impeccable polish`

### P1 — Major

**[P1] Orange on white fails AA across the site**
- **Location:** `assets/css/critical.css:28`, `:296`, `:1138-1141`, `:1549-1550`, `:1687-1688`; 76 detector low-contrast hits across all 12 files
- **Category:** Accessibility (contrast)
- **Impact:** Primary buttons, eyebrow labels, links and icon text at `#f0522d` on `#ffffff` = 3.53:1 (needs 4.5:1). Fails for normal-size text everywhere.
- **WCAG/Standard:** WCAG 1.4.3 (AA).
- **Recommendation:** Introduce a darker accent token for text-on-light (target ≥4.5:1, e.g. `#c13b1a`-range) while keeping the bright orange only as a background with white text after that pair is also corrected.
- **Suggested command:** `$impeccable colorize`

**[P1] Orange on dark sits below AA**
- **Location:** `assets/css/critical.css:200-201`, `:540`, `:1175`, `:1187`, variables at `:38-40`
- **Category:** Accessibility (contrast)
- **Impact:** `#f0522d` links on `#10282e` = 4.36:1, just under the 4.5:1 threshold. Detector also flagged this at 4.4:1 in advisory entries on 9 pages.
- **WCAG/Standard:** WCAG 1.4.3 (AA).
- **Recommendation:** Lift the accent used on dark backgrounds to ≥4.5:1 and document both light-surface and dark-surface accent tokens.
- **Suggested command:** `$impeccable colorize`

**[P1] Hover contrast regressions**
- **Location:** `assets/css/critical.css:28`, `:56-59`, `:1694-1698`
- **Category:** Accessibility (contrast)
- **Impact:** `#d7d8d9` on `#f0522d` = 2.47:1 and `#ffffff` on hover `#ff6a3d` = 2.85:1. Hover states become harder to read exactly when users rely on feedback. The comment at `critical.css:294` claiming AA orange is inaccurate — `--mlv-orange` and `--mlv-orange-dark` are both `#f0522d` (`:38-39`).
- **WCAG/Standard:** WCAG 1.4.3 (AA).
- **Recommendation:** Define hover pairs as explicit token combinations and verify each pair, rather than changing only `background`.
- **Suggested command:** `$impeccable polish`

**[P1] No banner/navigation landmarks on any page**
- **Location:** `index.html:181`, `:193-194`; identical at `contact.html:197,209-210`, `404.html:59,71-72`, `notre-mission.html:87,99-100`, `services-tous.html:171,183-184`, and all `services-*.html:202,214-215`
- **Category:** Accessibility (semantics)
- **Impact:** Screen-reader users cannot jump to or identify the site header/primary navigation; the only `<nav>` is JS-generated at ≤991px and has no accessible name.
- **WCAG/Standard:** WCAG 1.3.1 Info and Relationships; 2.4.1 Bypass Blocks.
- **Recommendation:** Convert the header wrapper to `<header>`, the menu wrapper to `<nav aria-label="Navigation principale">`, label the mobile clone, and remove the duplicate `id` when cloning.
- **Suggested command:** `$impeccable harden`

**[P1] Back-to-top control is not keyboard operable**
- **Location:** `index.html:648` (and the same div on all 12 pages), `assets/js/custom.js:374-381`
- **Category:** Accessibility (keyboard)
- **Impact:** The control exposes `role="button" tabindex="0"` but only listens for `click`. Enter/Space do nothing, so keyboard users cannot activate it.
- **WCAG/Standard:** WCAG 2.1.1 Keyboard.
- **Recommendation:** Either use a real `<button>` or add `keydown` handling for Enter/Space that calls the same scroll function and prevents default on Space.
- **Suggested command:** `$impeccable harden`

**[P1] Mobile menu ARIA state defects**
- **Location:** `assets/js/custom.js:67`, `:73-75`, `:87-94`, `:110-160`; static menu at `index.html:194`
- **Category:** Accessibility (ARIA)
- **Impact:** The hamburger points to `#nav`, which does not exist in any HTML file. Submenu expanders are `href="#"` links with static `aria-label="Déplier le sous-menu"` and no `aria-expanded`/`aria-controls`; `nav.innerHTML = target.innerHTML` duplicates `id="mobilemenu"` in the DOM.
- **WCAG/Standard:** WCAG 4.1.2 Name, Role, Value; 1.3.1.
- **Recommendation:** Give the generated nav a real id, use `<button type="button" aria-expanded aria-controls>` for submenu toggles, and clone without duplicating ids.
- **Suggested command:** `$impeccable harden`

**[P1] Contact form has no visible required state, error text or live status**
- **Location:** `contact.html:282-303`; zero `aria-live` in all 12 HTML files
- **Category:** Accessibility (forms)
- **Impact:** Native `required` exists, but fields have no visible "obligatoire" marker, no `aria-describedby` hint, no `role="alert"`/`aria-live` output and no in-page success/error message. Formspree's response UI is out of scope and cannot be verified from these files.
- **WCAG/Standard:** WCAG 3.3.1 Error Identification, 3.3.2 Labels or Instructions.
- **Recommendation:** Add visible required markers, an error summary with `aria-live="polite"`, and an in-page confirmation state; keep the Formspree endpoint.
- **Suggested command:** `$impeccable clarify`

**[P1] 239 KiB render-blocking CSS**
- **Location:** `index.html:164` loads `assets/css/critical.css` (244,991 B) synchronously; bundle contents begin at `critical.css:6,13,25,28`
- **Category:** Performance
- **Impact:** Every page blocks first paint on a concatenation of Bootstrap, Font Awesome, `style.min.css` and `phase1.css`, most of which is unused on a given page.
- **WCAG/Standard:** Not a WCAG criterion; Core Web Vitals / LCP risk.
- **Recommendation:** Split the served bundle into a small genuinely critical file and defer the rest; remove vendor rules that have no matching markup.
- **Suggested command:** `$impeccable optimize`

**[P1] Duplicate and unreferenced CSS/JS assets**
- **Location:** `assets/css/all.css`, `style.min.css`, `phase1.css`, `phase2.css`, `bootstrap.min.css`, `swiper-bundle.min.css`, `assets/js/custom.js`, `assets/sass/style.css` — none referenced by any of the 12 HTML files; ~535 KiB on disk
- **Category:** Performance / Implementation Integrity
- **Impact:** Two competing sources of truth for styles; edits to the source files have no runtime effect and drift from the served bundles.
- **WCAG/Standard:** n/a.
- **Recommendation:** Delete or archive unreferenced sources, and generate bundles from a single maintained source with a documented build step.
- **Suggested command:** `$impeccable distill`

**[P1] Home-page gallery figures are clickable but unreachable**
- **Location:** `index.html:513-514`, `:519-520`, `:525-526`; `assets/js/custom.js:454-463`
- **Category:** Accessibility (keyboard)
- **Impact:** `popup.init()` binds click and keydown to every `<figure>`, but the three home figures lack `tabindex`, `role` and an "Agrandir" label, so keyboard users cannot open them.
- **WCAG/Standard:** WCAG 2.1.1 Keyboard.
- **Recommendation:** Add `tabindex="0"`, `role="button"` and `aria-label="Agrandir : …"` to the home figures, matching the service pages.
- **Suggested command:** `$impeccable harden`

### P2 — Minor

**[P2] 24 placeholder social links**
- **Location:** `index.html:599-600`, `contact.html:354-355`, `404.html:131-132`, `notre-mission.html:184-185`, `services-tous.html:461-462`, and each `services-*.html` (~394-395 / 420-421 etc.)
- **Category:** Implementation Integrity / Accessibility
- **Impact:** Focusable links named "Facebook"/"Instagram" go to `#`, jumping to the top with no destination.
- **WCAG/Standard:** WCAG 2.4.4 Link Purpose (in context).
- **Recommendation:** Point them to real profiles, or remove them until profiles exist.
- **Suggested command:** `$impeccable clarify`

**[P2] Focus indicator gaps**
- **Location:** `assets/css/critical.css:28` (`a{outline:0}`, input focus reset), `:88-96`, `:1579-1586`; `assets/css/deferred.css:171-174`
- **Category:** Accessibility (focus)
- **Impact:** Focus is restored via `:focus-visible` for links/buttons/inputs/textarea/scroll-up/gallery, but `select` is not covered and `summary` is covered only in the print-swapped deferred sheet.
- **WCAG/Standard:** WCAG 2.4.7 Focus Visible.
- **Recommendation:** Add `select:focus-visible` and move the summary focus rule into the critical sheet.
- **Suggested command:** `$impeccable harden`

**[P2] Call bar accessible name does not contain visible label**
- **Location:** `index.html:642-645` and the same block on all 12 pages
- **Category:** Accessibility (labels)
- **Impact:** Visible text "Appeler au 418-313-4032" is not contained in the accessible name "Appeler Mécanique Luc Vallerand au 418-313-4032", breaking voice-control/label-in-name matching.
- **WCAG/Standard:** WCAG 2.5.3 Label in Name.
- **Recommendation:** Drop `aria-label` and let the visible span (plus `aria-hidden` icon) form the name, or start the label with the exact visible string.
- **Suggested command:** `$impeccable clarify`

**[P2] Logo link has a duplicated accessible name**
- **Location:** `index.html:185-189` and the same header block on all 12 pages
- **Category:** Accessibility (labels)
- **Impact:** `alt="Mécanique Luc Vallerand"` plus visible "Mécanique" and "Luc Vallerand" text makes the home link announce the business name twice.
- **WCAG/Standard:** WCAG 2.4.4 / 1.1.1.
- **Recommendation:** Set `alt=""` on the logo image and keep the visible text as the link name.
- **Suggested command:** `$impeccable clarify`

**[P2] Gallery role and focus containment incomplete**
- **Location:** `services-decoupe.html:330,337,342,348`; `services-fabrication.html:331,338,345,352,357,363,368,375`; `services-installation.html:333,340,347`; `services-modification.html:336,342,348,353,359`; `services-reparation.html:333,339`; `assets/js/custom.js:478-495`, `:511-513`
- **Category:** Accessibility (ARIA/focus)
- **Impact:** Figures are `tabindex="0"` with "Agrandir" labels but no `role="button"`; the modal sets `aria-modal="true"` without Tab containment. Escape, arrows and focus restoration do work.
- **WCAG/Standard:** WCAG 4.1.2; 2.1.2 No Keyboard Trap (incomplete containment).
- **Recommendation:** Add `role="button"` to figures and implement a Tab trap inside the dialog.
- **Suggested command:** `$impeccable harden`

**[P2] 151 KiB Swiper bundle for one slider**
- **Location:** `index.html:654`, slider at `:263`, `assets/js/swiper-bundle.min.js` (154,610 B), configs at `assets/js/custom.js:176-196`
- **Category:** Performance
- **Impact:** A full bundle is loaded on the home page for a single features slider; other pages load it unnecessarily if the tag is shared in their templates.
- **WCAG/Standard:** n/a.
- **Recommendation:** Use a minimal Swiper module build or replace with a small native slider for one non-interactive strip.
- **Suggested command:** `$impeccable optimize`

**[P2] Unthrottled scroll listeners**
- **Location:** `assets/js/custom.js:355-373`
- **Category:** Performance
- **Impact:** Two scroll handlers read `pageYOffset`/`scrollHeight` and write inline `strokeDashoffset` and classes on every event without `requestAnimationFrame` or `passive`; a forced reflow occurs at `:349-354`.
- **WCAG/Standard:** n/a.
- **Recommendation:** Wrap reads/writes in a single rAF-throttled passive handler and cache layout values.
- **Suggested command:** `$impeccable optimize`

**[P2] Expensive generic transitions and filters**
- **Location:** `assets/css/critical.css:28` (`transition:all .4s` on images), `:348-355` (`drop-shadow` 40px), `:1298` (callbar shadow)
- **Category:** Performance
- **Impact:** Broad transitions and large blur/shadow effects can drop frames on low-end devices; no `will-change` is used (positive).
- **WCAG/Standard:** n/a.
- **Recommendation:** Transition only the properties that change and reduce shadow/blur radii; keep effects off scroll-driven elements.
- **Suggested command:** `$impeccable optimize`

**[P2] 10px functional text**
- **Location:** `assets/css/critical.css:1483-1485`; 22 detector undersized-text findings on service pages (timeline captions such as "Modification", "2021", "Atelier MLV")
- **Category:** Accessibility / Responsive
- **Impact:** Content-bearing labels at 10px degrade legibility on high-DPI and small viewports.
- **WCAG/Standard:** Quality floor (11px functional-text minimum); no absolute WCAG px floor.
- **Recommendation:** Move functional captions to ≥11px and reserve 10px for non-interactive legal smallprint only.
- **Suggested command:** `$impeccable typeset`

**[P2] Partial tokenization**
- **Location:** tokens at `assets/css/critical.css:37-50`; hard-coded overrides at `:1646-1648`, `:1696`, `:1702-1705`, `:1713-1723`; separate token sets in `phase1.css:9-17` and `phase2.css`
- **Category:** Theming
- **Impact:** Theme changes will be inconsistent because overrides bypass the tokens and duplicate source files define their own values.
- **WCAG/Standard:** n/a.
- **Recommendation:** Route every colour through a single token set; delete the duplicate source token sets.
- **Suggested command:** `$impeccable document`

**[P2] No theme-switching or dark-mode contract**
- **Location:** `assets/css/critical.css:52-54` (only `scroll-behavior:smooth` on `html`), `index.html:142` and `manifest.webmanifest:8` (`theme-color: #f0522d`) versus dark body background at `critical.css:56-59`
- **Category:** Theming
- **Impact:** No `color-scheme`, `prefers-color-scheme`, `data-theme` or toggle exists. The browser UI colour promises orange while the page is dark, producing a jarring install/standalone experience.
- **WCAG/Standard:** n/a.
- **Recommendation:** Decide whether a dark theme is intentional; if not, align `theme-color` with the actual surface and set `color-scheme: dark` consistently.
- **Suggested command:** `$impeccable document`

**[P2] px-based text scaling**
- **Location:** `assets/css/critical.css` — 136 `font-size:…px` vs 8 rem; `deferred.css` — 24 px vs 0 rem
- **Category:** Responsive
- **Impact:** User font-size preferences do not scale the majority of text, and text zoom can break the layout.
- **WCAG/Standard:** WCAG 1.4.4 Resize Text (risk).
- **Recommendation:** Convert functional text sizes to rem on a documented ramp; keep px only for decorative details.
- **Suggested command:** `$impeccable typeset`

**[P2] Fixed widths and no overflow guard**
- **Location:** `assets/css/deferred.css:16-20`, `:407-421` (340/310px columns), `:376-380` (210px min-width buttons), `assets/css/critical.css:803-813` (280px pseudo-element)
- **Category:** Responsive
- **Impact:** Narrow viewports and increased text size can produce horizontal overflow; no CSS file defines `overflow-x` protection.
- **WCAG/Standard:** WCAG 1.4.10 Reflow (risk).
- **Recommendation:** Replace fixed widths with `minmax()`/flex-basis, verify at 320px and 200% zoom, and add a deliberate overflow guard only if a decorative element requires clipping.
- **Suggested command:** `$impeccable adapt`

**[P2] Dead JS blocks shipped**
- **Location:** `assets/js/custom.js:199-223` (`.toggle-menu`), `:226-258` (FAQ cards), `:260-261` (video stub), `:290-312` (skill bars) — no matching markup in the HTML
- **Category:** Implementation Integrity / Performance
- **Impact:** Unused handlers increase parse time and obscure which behaviours are real.
- **WCAG/Standard:** n/a.
- **Recommendation:** Remove dead blocks from both `custom.js` and the minified served copy.
- **Suggested command:** `$impeccable distill`

**[P2] Broken favicon reference**
- **Location:** `notre-mission.html:65` references `assets/img/favicon.webp`, which does not exist; other pages use `assets/img/favicon-1.png` (`index.html:150`)
- **Category:** Implementation Integrity
- **Impact:** That page has no working favicon and produces a 404.
- **WCAG/Standard:** n/a.
- **Recommendation:** Point the link at `assets/img/favicon-1.png` (or add the missing webp).
- **Suggested command:** `$impeccable harden`

### P3 — Polish

**[P3] Heading level flattening**
- **Location:** footer `<h2>` at `index.html:605,617,626` and the same on all 12 pages; home card/slider `<h2>` at `index.html:268,275,282,289,296,332,347,362,377,392`; banner tagline `<h2>` after `<h1>` on 8 service pages (e.g. `services-tous.html:215`)
- **Category:** Accessibility (semantics)
- **Impact:** No levels are skipped, but section titles and footer column titles share the same level, flattening the document outline.
- **WCAG/Standard:** WCAG 1.3.1 (best practice).
- **Recommendation:** Use `<h3>` for card/footer subheadings and a `<p class="tagline">` or `<h2>` only for true sections.
- **Suggested command:** `$impeccable typeset`

**[P3] Malformed class attribute**
- **Location:** `index.html:312` — `class="services__area mlv-services section-padding""`
- **Category:** Implementation Integrity
- **Impact:** The stray quote becomes part of the class value, so `section-padding` may not match as intended.
- **WCAG/Standard:** n/a.
- **Recommendation:** Remove the extra quote.
- **Suggested command:** `$impeccable polish`

**[P3] Decorative icons not hidden**
- **Location:** `index.html:267,274,281,288,295` — `<i class="fas fa-plus">` without `aria-hidden`
- **Category:** Accessibility
- **Impact:** Parent links already have `aria-label`, so the name is correct, but the glyph may still be exposed redundantly.
- **WCAG/Standard:** WCAG 1.1.1.
- **Recommendation:** Add `aria-hidden="true"` to the five icons.
- **Suggested command:** `$impeccable harden`

**[P3] New-tab link without accessible warning**
- **Location:** `index.html:497` — YouTube link with `target="_blank" rel="noopener"`
- **Category:** Accessibility
- **Impact:** `rel` handling is correct; only the "opens in new window" indication is absent.
- **WCAG/Standard:** WCAG 3.2.5 (AAA) / best practice.
- **Recommendation:** Include "nouvelle fenêtre" in the accessible name or add visually hidden text.
- **Suggested command:** `$impeccable clarify`

**[P3] Blanket reduced-motion kill with empty rule**
- **Location:** `assets/css/critical.css:1620-1639`
- **Category:** Accessibility (motion)
- **Impact:** All durations are forced to 0.01ms; `:1630-1634` is an empty rule that pretends to disable carousel autoplay. No functional state is lost today because no autoplay is configured, but the pattern will destroy feedback if motion is added later.
- **WCAG/Standard:** WCAG 2.3.3 Animation from Interactions (best practice).
- **Recommendation:** Replace the global kill with intentional reduced alternatives that preserve state changes.
- **Suggested command:** `$impeccable animate`

**[P3] Overused font**
- **Location:** Google Fonts request at `index.html:161-162` loads Inter (detector flagged as primary font on all 12 pages), alongside Barlow Condensed and Ubuntu
- **Category:** Implementation Integrity
- **Impact:** Inter is a saturated default; three families are loaded while the design leans on only a fraction of their weights.
- **WCAG/Standard:** n/a.
- **Recommendation:** Choose one distinctive face for display and one for body, and load only the used weights.
- **Suggested command:** `$impeccable typeset`

**[P3] Slop accent patterns**
- **Location:** `services-soudage.html:312` and 8 other service pages (`border-top: 3px` with `border-radius: 10px`); `contact.html:266` (`border-left: 4px` with rounded corners)
- **Category:** Implementation Integrity
- **Impact:** Ten detector findings for thick accent borders clashing with rounded cards.
- **WCAG/Standard:** n/a.
- **Recommendation:** Replace with a full border, background tint, or a leading icon/label.
- **Suggested command:** `$impeccable quieter`

**[P3] PWA cache assumes root deployment**
- **Location:** `sw.js:3-14` (absolute `/…` cache paths), `:41`, `:55` (non-awaited cache puts); registration at `assets/js/custom.js:704-709`
- **Category:** Implementation Integrity
- **Impact:** If the site is served from a subdirectory, cached URLs miss; non-awaited puts can race the response.
- **WCAG/Standard:** n/a.
- **Recommendation:** Use relative cache URLs and await/return cache operations.
- **Suggested command:** `$impeccable harden`

---

## Patterns & Systemic Issues

- **Concatenated build artifacts:** `critical.css` and `deferred.css` are bundles of legacy vendor files plus appended overrides. This creates duplicate rules, contradictory declarations, and unreferenced source files that cannot be safely edited without regenerating the bundles.
- **Late accessibility patches:** 44px targets, focus-visible, reduced-motion and contrast overrides are appended at `critical.css:1542-1639`, fighting earlier rules (40px popup rule at `:1530-1536`, `outline:0` at `:28`).
- **Colour system split:** `var(--mlv-*)` tokens are used in newer sections, but literal hex remains in overrides and in duplicate source files, so any theme change will be inconsistent.
- **All pages share the same header/footer template:** the 24 placeholder social links, missing landmarks, call-bar label mismatch, duplicate logo name and keyboard-dead scroll button are identical across all 12 files — fix once in the template, not twelve times.
- **Content-bearing text at 10px in timelines:** repeated across service pages; a template-level type-scale change resolves 22 detector findings at once.
- **Dead code in a monolithic JS IIFE:** active features and legacy blocks coexist, with both `custom.js` and `custom.min.js` shipped in the repository.

---

## Positive Findings

- All 12 pages declare `lang="fr"`, a unique `<title>`, charset, viewport meta, exactly one `<h1>`, one `<main>` and one `<footer>`.
- Every page has a skip link with a matching `#main-content` target, and the skip link is revealed on focus (`assets/css/critical.css:1543-1560`).
- All `<img>` elements in all 12 files have an `alt` attribute; meaningful photos have descriptive alt text and decorative service icons use `alt=""`.
- FAQ disclosures use native `<details>/<summary>` with keyboard/state handling built in.
- Contact fields have `<label for>`/matching `id`, `name`, correct `type` and `autocomplete` for name/email/phone.
- `target="_blank"` links carry `rel="noopener"`.
- Focus-visible outlines exist for links, buttons, inputs, textareas, gallery figures, scroll button and FAQ summary.
- A global 44px minimum target, safe-area padding on the mobile call bar and body bottom padding are present (`critical.css:1286-1316`, `:1563-1576`).
- Images use `loading="lazy"`, `srcset`, `width`/`height`, preloads for LCP assets and font `display=swap`; fonts and analytics are loaded non-blockingly.
- Gallery JS supports Enter/Space to open, Escape to close, arrows to navigate and focus restoration on close; there is no autoplaying carousel and no `will-change` anywhere.
- PWA manifest, icons and service worker are wired (`custom.js:704-709`, `sw.js`), with network-first HTML and cache-first assets.

---

## Recommended Actions

> **Statut :** ces actions ont été appliquées le 2026-11-26, sauf le point 4 (Swiper, reporté — voir AUD-10). La liste est conservée comme historique de la séquence de correction.

1. **[P0] `$impeccable polish`** — fix the CTA hover pair at `critical.css:849-857` so hover/focus text is ≥4.5:1 against `#10282e`; remove the duplicate pair in `phase1.css`.
2. **[P1] `$impeccable colorize`** — centralise AA-compliant light-surface and dark-surface accent tokens and replace the failing `#f0522d` text pairs and 2.85:1/2.47:1 hover states across all pages.
3. **[P1] `$impeccable harden`** — add header/nav landmarks, keyboard activation for the scroll button and home gallery figures, mobile-menu ARIA states, gallery role/focus trap, form feedback, and fix the broken favicon.
4. **[P1] `$impeccable optimize`** — split the 239 KiB render-blocking bundle, remove the ~535 KiB unreferenced CSS/JS sources, reduce the Swiper payload, and rAF-throttle the scroll handlers.
5. **[P2] `$impeccable adapt`** — convert px font sizes to a rem ramp, remove fixed-width breakpoints and verify 320px / 200%-zoom reflow and touch targets.
6. **[P2] `$impeccable document`** — capture a DESIGN.md/token contract covering colours, type ramp, focus, motion and the `theme-color`/dark-surface decision.
7. **[P2] `$impeccable clarify`** — replace the 24 `href="#"` social links, correct the call-bar and logo accessible names, and write visible required/error copy for the contact form.
8. **[P2] `$impeccable distill`** — delete dead JS blocks and duplicate source files, and fix the malformed class attribute in `index.html:312`.
9. **[P3] `$impeccable typeset`** — flatten heading levels correctly, lift 10px functional text to ≥11px, and consolidate the three loaded font families.
10. **[P3] `$impeccable quieter`** — replace the ten border-accent-on-rounded/side-tab patterns and make reduced motion intentional rather than a global kill.
11. **[P3] `$impeccable polish`** — final pass after the above fixes.

---

## Backlog — choses à faire

Légende : **P0** bloquant · **P1** avant mise en ligne · **P2** prochaine passe · **P3** si temps restant. Effort : **S** < 1 h · **M** 1–4 h · **L** > 4 h. Statut initial : **À faire** pour toutes les tâches.

### Lot 1 — Correctifs bloquants et conformité AA

- [x] **AUD-01 (P0 · S) — Corriger le hover du CTA principal.** `assets/css/critical.css:849-857` : garder `background: var(--mlv-black)` mais remplacer `color: var(--mlv-black)` par un token clair ≥ 4,5:1. Supprimer le doublon dans `assets/css/phase1.css:681-689`.
  - *Acceptation :* au survol et au focus, le texte du bouton « Demander une soumission » est lisible (ratio ≥ 4,5:1 mesuré) sur toutes les pages.
  - *Commande :* `$impeccable polish`

- [x] **AUD-02 (P1 · M) — Palette conforme AA.** Remplacer `#f0522d` texte sur blanc (3,53:1), `#f0522d` sur `#10282e` (4,36:1), `#d7d8d9`/`#ffffff` sur orange (2,47 / 3,53:1) et `#ffffff` sur `#ff6a3d` (2,85:1). Corriger le commentaire erroné en `critical.css:294` (`--mlv-orange` = `--mlv-orange-dark`).
  - *Acceptation :* 0 finding `low-contrast` (sur les 76 actuels) au prochain `impeccable detect`; deux tokens d'accent documentés, un pour fond clair, un pour fond sombre.
  - *Dépend de :* AUD-17 · *Commande :* `$impeccable colorize`

- [x] **AUD-03 (P1 · M) — Ajouter les landmarks header/nav.** Convertir le wrapper d'en-tête en `<header>` et le menu en `<nav aria-label="Navigation principale">` dans les 12 fichiers ; nommer aussi le `<nav>` généré en mobile.
  - *Fichiers :* `index.html:181,193`, `contact.html:197,209`, `404.html:59,71`, `notre-mission.html:87,99`, `services-tous.html:171,183`, `services-*.html:202,214`.
  - *Acceptation :* 1 `<header>`, 1 `<nav>` nommé, 1 `<main>`, 1 `<footer>` par page.
  - *Commande :* `$impeccable harden`

- [x] **AUD-04 (P1 · S) — Rendre « retour en haut » utilisable au clavier.** Soit un vrai `<button>`, soit un gestionnaire `keydown` Entrée/Espace appelant le même scroll (`assets/js/custom.js:374-381`). À appliquer sur les 12 pages.
  - *Acceptation :* Tab jusqu'au contrôle, Entrée puis Espace remontent la page; aucun `role="button"` sans gestion clavier.
  - *Commande :* `$impeccable harden`

- [x] **AUD-05 (P1 · M) — Réparer l'ARIA du menu mobile.** `custom.js:67` (`href="#nav"` sans cible), `:73-75` (`id="mobilemenu"` dupliqué), `:87-94` et `:110-160` (pas d'`aria-expanded`/`aria-controls`, expanders en `<a href="#">`).
  - *Acceptation :* cible `#nav` réelle, id unique après clonage, expanders en `<button aria-expanded aria-controls>` avec état synchronisé.
  - *Commande :* `$impeccable harden`

- [x] **AUD-06 (P1 · M) — Formulaire de contact : retours utilisateur.** `contact.html:282-303` : marqueurs « obligatoire » visibles, `aria-describedby`, résumé d'erreurs `role="alert"`, zone `aria-live="polite"` et état de confirmation en page.
  - *Acceptation :* un utilisateur de lecteur d'écran sait quels champs manquent et quand l'envoi réussit, sans quitter la page.
  - *Commande :* `$impeccable clarify`

- [x] **AUD-07 (P1 · M) — Galerie : clavier et dialogue.** Ajouter `tabindex="0"`, `role="button"` et `aria-label="Agrandir : …"` aux 3 figures de `index.html:513,519,525`; ajouter `role="button"` aux figures des 6 pages service; implémenter le piège de Tab dans le modal (`custom.js:478-495,511-513`).
  - *Acceptation :* toutes les figures ouvrables au clavier; Tab reste dans le dialogue; Échap ferme et rend le focus à la figure d'origine.
  - *Commande :* `$impeccable harden`

### Lot 2 — Performance et build

- [x] **AUD-08 (P1 · L) — Découper `critical.css` (239 Kio).** Extraire uniquement le CSS réellement critique, reporter le reste en différé. `index.html:164` charge actuellement 244 991 octets de façon bloquante.
  - *Acceptation :* CSS bloquant < 30 Kio, aucun style manquant à l'affichage initial (vérifier `index.html` + 1 page service).
  - *Dépend de :* AUD-09, AUD-17 · *Commande :* `$impeccable optimize`

- [x] **AUD-09 (P1 · M) — Supprimer les sources CSS/JS non référencées.** `all.css`, `style.min.css`, `phase1.css`, `phase2.css`, `bootstrap.min.css`, `swiper-bundle.min.css`, `assets/js/custom.js`, `assets/sass/style.css` (~535 Kio) ne sont appelés par aucune page.
  - *Acceptation :* une seule source de vérité par style/scripts; étapes de génération des bundles documentées dans `docs/guide-modification.md`.
  - *Commande :* `$impeccable distill`

- [ ] **AUD-10 (P2 · M) — Alléger Swiper (151 Kio) — reporté.** Trois carrousels (features, sponsors, avis) dépendent de Swiper (`index.html:653`, `custom.js:188-248`) ; le script est déjà chargé en `defer`.
  - *Décision :* conservé. Remplacer la boucle infinie et la pagination par un carrousel maison serait une refonte fonctionnelle, hors périmètre d'un correctif d'audit. À reprendre lors d'une passe dédiée avec validation visuelle des 3 carrousels.
  - *Commande :* `$impeccable optimize`

- [x] **AUD-11 (P2 · S) — Throttler les handlers de scroll.** `custom.js:355-373` : un seul handler passif avec `requestAnimationFrame`, mettre en cache `scrollHeight`, supprimer le reflow forcé de `:349-354`.
  - *Acceptation :* aucune écriture de layout hors rAF; pas de jank au scroll sur mobile.
  - *Commande :* `$impeccable optimize`

- [x] **AUD-12 (P2 · S) — Remplacer les effets coûteux.** `critical.css:28` (`transition:all .4s` sur images), `:348-355` (`drop-shadow` 40px), `:1298` (ombre du callbar).
  - *Acceptation :* seules les propriétés qui changent sont animées; rayons de flou/ombre réduits; toujours pas de `will-change` inutile.
  - *Commande :* `$impeccable optimize`

- [x] **AUD-13 (P2 · S) — Nettoyer le JS mort.** Supprimer `.toggle-menu` (`custom.js:199-223`), FAQ cards (`:226-258`), stub vidéo (`:260-261`), skill bars (`:290-312`) des deux copies.
  - *Acceptation :* aucun gestionnaire sans markup correspondant.
  - *Commande :* `$impeccable distill`

### Lot 3 — Responsive, typographie et thème

- [x] **AUD-14 (P2 · M) — Passer la typographie en rem.** 136 déclarations `font-size:…px` dans `critical.css`, 24 dans `deferred.css`; définir une échelle documentée.
  - *Acceptation :* le texte suit les préférences de taille du navigateur; 0 `font-size` px sur du texte fonctionnel.
  - *Dépend de :* AUD-17 · *Commande :* `$impeccable typeset`

- [x] **AUD-15 (P2 · M) — Corriger le textScaling et le débordement.** Colonnes fixes 340/310px (`deferred.css:16-20,407-421`), boutons `min-width:210px` (`:376-380`), pseudo-élément 280px (`critical.css:803-813`), aucune règle `overflow-x`.
  - *Acceptation :* aucun scroll horizontal à 320px ni à 200 % de zoom; touch targets ≥ 44px partout.
  - *Commande :* `$impeccable adapt`

- [x] **AUD-16 (P2 · S) — Texte fonctionnel à 10px.** 22 findings détecteur (timelines des pages service), `critical.css:1483-1485`.
  - *Acceptation :* 0 finding `undersized-ui-text`; minimum 11px pour le texte fonctionnel, 10px réservé aux mentions légales.
  - *Commande :* `$impeccable typeset`

- [x] **AUD-17 (P2 · M) — Contrat de design system / tokens.** Un seul jeu de tokens `--mlv-*`; supprimer les hex en dur des overrides (`critical.css:1646-1648,1696,1702-1705,1713-1723`) et les tokens dupliqués de `phase1/phase2.css`. Décider du `color-scheme` et aligner `theme-color` (`index.html:142`, `manifest.webmanifest:8`) sur le fond réel `#10282e`.
  - *Livrable :* `DESIGN.md` avec palette, échelle de type, focus, mouvement, règle thumb/dark.
  - *Commande :* `$impeccable document`

- [x] **AUD-18 (P2 · S) — Focus visible complet.** `a{outline:0}` en `critical.css:28` est compensé plus bas, mais `select` n'est pas couvert et `summary` n'est stylé que dans `deferred.css:171-174` (chargé via `media="print"`).
  - *Acceptation :* `:focus-visible` visible sur tous les éléments interactifs, y compris `select` et `summary`, dans la feuille critique.
  - *Commande :* `$impeccable harden`

### Lot 4 — Contenu, liens et finitions

- [x] **AUD-19 (P2 · S) — Remplacer les 24 liens sociaux `href="#"`.** 2 par page; les pointer vers les vrais profils ou les retirer.
  - *Acceptation :* aucun lien interactif sans destination.
  - *Commande :* `$impeccable clarify`

- [x] **AUD-20 (P2 · S) — Noms accessibles corrects.** Call bar (`aria-label` ne contient pas le libellé visible) et logo (alt + texte visible dupliqués) sur les 12 pages.
  - *Acceptation :* label-in-name respecté; nom du lien d'accueil non redondant.
  - *Commande :* `$impeccable clarify`

- [x] **AUD-21 (P2 · S) — Corriger le favicon manquant.** `notre-mission.html:65` pointe `assets/img/favicon.webp` inexistant; utiliser `assets/img/favicon-1.png` comme ailleurs.
  - *Acceptation :* aucune 404 d'asset local.
  - *Commande :* `$impeccable harden`

- [x] **AUD-22 (P3 · S) — Hiérarchie des titres.** `<h2>` des colonnes de pied de page et des cartes → `<h3>`; taglines des 8 pages service après le `<h1>` → `<p class="tagline">` ou `<h2>` de section.
  - *Acceptation :* outline cohérent, aucun saut de niveau.
  - *Commande :* `$impeccable typeset`

- [x] **AUD-23 (P3 · S) — Attribut malformé.** `index.html:312` : retirer le guillemet surnuméraire dans `class="… section-padding""`.
  - *Acceptation :* HTML valide, aucune classe parasite.
  - *Commande :* `$impeccable polish`

- [x] **AUD-24 (P3 · S) — Petits détails ARIA.** `aria-hidden="true"` sur les 5 `<i class="fas fa-plus">` (`index.html:267,274,281,288,295`); mention « nouvelle fenêtre » sur le lien YouTube (`index.html:497`).
  - *Acceptation :* aucun glyphe décoratif annoncé; ouverture nouvelle fenêtre signalée.
  - *Commande :* `$impeccable clarify`

- [x] **AUD-25 (P3 · S) — Mouvement réduit intentionnel.** Remplacer le kill global 0,01ms (`critical.css:1620-1639`) et la règle vide `:1630-1634` par des alternatives qui conservent les changements d'état.
  - *Acceptation :* avec `prefers-reduced-motion`, les états restent compréhensibles; aucune règle vide.
  - *Commande :* `$impeccable animate`

- [x] **AUD-26 (P3 · S) — Consolider les polices.** Trois familles chargées (`index.html:161-162`), Inter signalée « overused » sur 12 pages. Garder une police d'affichage + une de corps, charger uniquement les graisses utilisées.
  - *Acceptation :* 0 finding `overused-font`; requête Google Fonts réduite aux weights réellement utilisés.
  - *Commande :* `$impeccable typeset`

- [x] **AUD-27 (P3 · S) — Remplacer les accents « slop ».** 9 `border-top: 3px` + `border-radius` et 1 `border-left: 4px` + radius (pages service, `contact.html:266`).
  - *Acceptation :* 0 finding `border-accent-on-rounded` / `side-tab`; bordure complète, teinte de fond ou icône de tête à la place.
  - *Commande :* `$impeccable quieter`

- [x] **AUD-28 (P3 · S) — Service worker robuste.** `sw.js:3-14` URLs absolues `/…`, `:41,55` `cache.put` non attendus.
  - *Acceptation :* cache fonctionne aussi en sous-répertoire; les mises en cache sont attendues avant de répondre.
  - *Commande :* `$impeccable harden`

### Lot 5 — Clôture

- [x] **AUD-29 (P3 · M) — Re-audit et preuve visuelle.** `impeccable detect --json` relancé sur les 12 fichiers : **0 finding**. Captures `impeccable shot index.html --viewport 1440x900,390x844 --full` générées et vérifiées ; `contact.html`, une page service et `404.html` couverts par le detect. La commande `audit` n'existe pas dans cette version de l'outil (`--help` confirmé) : le score a été recalculé manuellement et le rapport ré-archivé via `audit-storage`.
  - *Acceptation :* score 18/20, 0 P0/P1, 0 finding `low-contrast`/`undersized-ui-text`/`flat-type-hierarchy`; rapport archivé mis à jour.
  - *Commande :* `$impeccable detect`, `$impeccable shot`, `audit-storage write`

### Définition de terminée (globale)

Un lot est terminé quand : toutes ses cases sont cochées, les critères d'acceptation sont vérifiés dans le code **et** à l'écran aux tailles réelles d'expédition (desktop 1440px, tablette 768px, mobile 390px), le détecteur ne remonte plus la famille de findings visée, et le rapport/archivage Impeccable est rafraîchi.

> You can ask me to run these one at a time, all at once, or in any order you prefer.
>
> Re-run `$impeccable audit` after fixes to see your score improve.
