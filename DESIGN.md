# Design system — Mécanique Luc Vallerand

> Contrat de design appliqué à l'audit du 2026-11-26. Ce fichier est la référence
> pour toute modification visuelle. Les décisions ici priment sur les anciens
> fichiers `phase1.css`, `phase2.css` et `style.min.css`, qui ont été retirés.

## Mode

**Operate.** Site de services industriels : la tâche à accomplir (trouver un
service, comprendre l'offre, appeler, demander une soumission) prime sur
l'expression. Identité existante conservée : bleu nuit industriel, accent
orange, photographies d'atelier, typographie condensed pour les titres.

## Fichiers de style — source de vérité

| Fichier | Rôle | Chargement |
|---|---|---|
| `assets/css/foundation.css` | Premier rendu : tokens, reset, grille minimale, en-tête, hero, focus, cibles tactiles | Bloquant (≈ 6 Kio) |
| `assets/css/critical.css` | Styles complets du site (bundle consolidé + surcharges) | Non bloquant (`rel=preload` → `rel=stylesheet`) |
| `assets/css/deferred.css` | Stylesdifférés (composants secondaires) | `media="print"` puis `all` |

Aucun autre fichier CSS n'est référencé par les pages. Ne pas réintroduire
`all.css`, `bootstrap.min.css`, `style.min.css`, `phase1.css`, `phase2.css`,
`swiper-bundle.min.css` ni `assets/sass/style.css` : ils n'auraient aucun effet.

## Couleurs

Définies une seule fois dans `:root` (`foundation.css` et `critical.css`).

| Token | Valeur | Usage |
|---|---|---|
| `--mlv-black` | `#10282e` | Surface sombre principale, `color-scheme: dark` |
| `--mlv-surface-2` | `#151b1b` | Surface sombre secondaire |
| `--mlv-white` | `#ffffff` | Texte sur accent / surfaces sombres |
| `--mlv-beige` | `#f3f2ed` | Surface claire (section services) |
| `--mlv-text` | `#d7d8d9` | Texte courant sur sombre |
| `--mlv-muted` | `#b0b3b5` | Texte secondaire sur sombre |
| `--mlv-orange` | `#f0522d` | Accent décoratif (traits, pastilles) — **jamais de texte** |
| `--mlv-orange-on-dark` | `#ff7043` | Texte/icônes sur `#10282e` — 5,60:1 |
| `--mlv-orange-on-light` | `#c2411f` | Texte sur blanc / beige — 5,16:1 / 4,60:1 |
| `--mlv-accent-bg` | `#c2411f` | Fond de bouton avec texte blanc — 5,16:1 |
| `--mlv-accent-bg-hover` | `#a83416` | Survol/focus de bouton — 6,63:1 |
| `--mlv-border` | `rgba(255,255,255,.1)` | Bordures sur sombre |

Règles :
- Ne jamais utiliser `#f0522d` pour du texte (3,53:1 sur blanc, 4,36:1 sur sombre).
- Ne jamais utiliser `#ff6a3d` comme fond avec du texte blanc (2,85:1).
- Vérifier chaque nouvelle paire texte/fond à ≥ 4,5:1 (≥ 3:1 pour le texte large).
- `theme-color` = `#10282e`, aligné sur la surface réelle du site (pas sur l'accent).

## Typographie

- Corps : **Ubuntu**, `1rem` (16px), line-height ~1,6.
- Titres h1–h4 : **Barlow Condensed**, tracking `≤ -0.015em`, h1 fluide `clamp(38px, 5vw, 66px)`.
- Aucune police « Inter » : elle a été retirée de la requête Google Fonts.
- Échelle en **rem** pour tout texte fonctionnel ; minimum **11px** (`0.6875rem`)
  pour les légendes, 10px réservé aux mentions légales non interactives.

## Espacement et formes

- Sections : `150px` en desktop, `90px` en mobile (`--section-padding` via `.section-padding`).
- Rayon principal : `var(--mlv-radius)` = 10px.
- Pas d'accent par bordure épaisse isolée sur carte arrondie : border complète 1px
  ou teinte de fond à la place.
- Ombres : décalage + flou doux ; éviter les `drop-shadow` à grand rayon.
- Aucune utilisation de `will-change`.

## Interactions et focus

- `:focus-visible` avec `outline: 2px solid var(--mlv-orange-on-dark)` et
  `outline-offset: 3px`, y compris `select`, `summary`, `[role="button"]`.
- Cibles tactiles ≥ **44 × 44px** (y compris les boutons d'expansion du menu).
- Le lien d'évitement reste le premier élément focusable de chaque page.

## Mouvement

- `scroll-behavior: smooth` par défaut.
- Avec `prefers-reduced-motion: reduce` : animations/transitions réduites, mais
  **les changements d'état restent visibles** (pas de `0.01ms` global, pas de
  règle vide). Le JS utilise `behavior:"auto"` pour le retour en haut.

## Composants à comportement JS

- Menu mobile : `<nav id="nav">` statique + clone sans `id` dupliqué, expanders
  en `<button aria-expanded aria-controls>`.
- Galerie : figures `tabindex="0" role="button"`, dialogue `aria-modal` avec
  piège de Tab, Échap/flèches/focus restauré.
- Formulaire : champs requis marqués visuellement, `#form-status` en
  `role="status" aria-live="polite"`, envoi via Formspree avec messages en français.
- Bouton « retour en haut » : clavier Entrée/Espace pris en charge.

## Responsive

- Points de rupture : 575, 767, 991/992, 1200, 1400px.
- Largeurs fluides (`minmax(0, 1fr)`, pourcentages) : pas de colonne fixe.
- `overflow-x: clip` sur `html, body` pour les éléments décoratifs.
- Vérifier à 320px et 200 % de zoom : aucun défilement horizontal.
