# Audit — Web Interface Guidelines (vercel-labs)

- **Date** : 2026-11-16
- **Périmètre** : 12 pages HTML (`index`, `contact`, `404`, `notre-mission`, `services-tous`, `services-decoupe`, `services-fabrication`, `services-installation`, `services-maintenance-industrielle`, `services-modification`, `services-reparation`, `services-soudage`) + `assets/js/custom.js` + `assets/css/critical.css`
- **Source des règles** : `https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`
- **Format** : `fichier:ligne` (cliquable dans VS Code)

---

## Transversal (12 pages)

```text
index.html:142 · 404.html:24 · contact.html:159 · notre-mission.html:66 · services-*.html:164
  - theme-color #f0522d ≠ fond de page --mlv-black #10282e (barre navigateur incohérente)

index.html:593,594 · 404.html:131,132 · contact.html:354,355 · notre-mission.html:184,185
services-decoupe.html:394,395 · services-fabrication.html:420,421 · services-installation.html:394,395
services-maintenance-industrielle.html:363,364 · services-modification.html:403,404
services-reparation.html:388,389 · services-soudage.html:363,364 · services-tous.html:461,462
  - liens sociaux href="#" du pied de page (liens morts, 24 occurrences) → URL réelle ou suppression
  - (les blocs banner__area-bottom du haut de page ont été retirés le 2026-11-16)

index.html:176
  - téléphone du pre-header en texte brut, pas de lien tel: (les autres pages/pied de page le font)

index.html:219 (+ équivalents sur chaque page)
  - cible du skip-link #main-content = <div> sans tabindex="-1" → focus non déplacé dans certains navigateurs

critical.css:50 (bloc html)
  - color-scheme: dark absent (scrollbars + contrôles natifs en clair)
  - touch-action: manipulation absent
  - scroll-margin-top absent sur les ancres/titres

critical.css:38 + 231
  - orange #f0522d sur #10282e ≈ 4.3:1 (< 4.5 AA) pour l'eyebrow 13px et les liens orange
```

## assets/js/custom.js

```text
custom.js:374-381
  - div.scroll-up role="button" tabindex="0" : click seul, pas de keydown Enter/Espace
  - fix : keydown (Enter/Space) → window.scrollTo, ou remplacer par <button>
```

## index.html

```text
index.html:244
  - alt="Véhicule utilitaire de Mécanique Luc Vallerand" probablement incohérent avec l'image de soudage (à vérifier)

index.html:185 (+ logo de chaque page)
  - logo above-the-fold sans fetchpriority="high" (mineur)

index.html:161
  - Google Fonts via media="print" onload → FOUT ; fallback noscript présent (acceptable)
```

## contact.html

```text
contact.html:295
  - input type="email" sans spellcheck="false" / autocapitalize="off" (mobile)

contact.html:290-310
  - formulaire POST Formspree : pas d'erreurs inline ni aria-live (acceptable en statique, mais pas de validation progressive)
```

## Styles / technique (hors guidelines, signalé)

```text
critical.css:6 (CSS vendeur minifié)
  - transition: all → lister les propriétés

assets/css/style.min.css, assets/css/phase1.css, assets/css/phase2.css, assets/sass/style.css
  - fichiers CSS non référencés par les pages (seuls critical.css + deferred.css sont chargés) → code mort
```

## Conformités vérifiées

```text
✓ skip-link présent sur les 12 pages + :focus visible
✓ lang="fr" partout, un seul h1 par page, hiérarchie h1→h2→h3 sans saut
✓ labels + for/id, autocomplete, inputmode (nom, courriel, téléphone), select avec bg/couleur explicites
✓ toutes les images : alt + width + height (+ loading="lazy" hors hero, fetchpriority="high" sur le hero)
✓ icônes décoratives aria-hidden="true" ; liens icônes (social, scroll) avec aria-label
✓ menu mobile : aria-label + aria-expanded + aria-controls logique (custom.js:66-71,134)
✓ focus-visible (outline orange, offset), prefers-reduced-motion, zones tactiles 44px
✓ viewport sans user-scalable=no ; callbar mobile avec env(safe-area-inset-bottom) + body padding-bottom 62px
✓ bannière contact/service en background-image (décoratif, alt non requis)
```

---

## Correctifs proposés (par priorité)

1. **Liens morts + clavier** : remplacer les `href="#"` par de vraies URL (ou retirer les blocs sociaux) ; ajouter la gestion `keydown` (Enter/Espace) sur `.scroll-up` dans `custom.js`.
2. **Thème sombre** : `color-scheme: dark` sur `html` (`critical.css:50`) et `theme-color` → `#10282e` sur les 12 pages.
3. **Tactile / ancres** : `touch-action: manipulation` global + `scroll-margin-top: 90px` sur `h1..h6` et `[id]`.
4. **Contenu** : corriger l'`alt` du hero (`index.html:244`) ; rendre le téléphone du pre-header cliquable (`tel:+14183134032`).
5. **Formulaires** : `spellcheck="false"` + `autocapitalize="off"` sur le champ courriel.
6. **Nettoyage** : supprimer ou archiver les CSS non référencés ; remplacer `transition: all` par les propriétés explicites.

Aucun de ces correctifs n'a encore été appliqué au moment de la rédaction de cet audit.
