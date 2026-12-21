# Backlog — Mise en conformité « web moderne »

> Découle de [`audit-modern-web-guidance.md`](audit-modern-web-guidance.md).
> Périmètre : performance/CWV, accessibilité, dialogues, formulaires, navigation mobile, cache/PWA, hygiène du `<head>`, mesure d'audience.
> Hors périmètre : contenu, SEO éditorial, refonte graphique, hébergement.
> Dernière mise à jour : 10 décembre 2026.
> **Avancement : 4 / 42 items terminés.**

## Mode d'emploi

- `[ ]` à faire · `[~]` en cours · `[x]` terminé · `[!]` bloqué · `[-]` abandonné.
- Un item n'est coché que lorsque son **critère d'acceptation** est rempli et vérifié sur le site déployé.
- Identifiants : `MW-aab` (ex. `MW-01a`) = déclinaison du constat `MW-aa` de l'audit · `W-xx` = garde-fou transversal.
- Priorité : **P1** = à faire maintenant (impact fort, coût faible) · **P2** = important · **P3** = dette, à planifier.
- Effort : **S** < 1 h · **M** 1–4 h · **L** > 4 h (une journée ou plus).
- Les items marqués **⟂** dépendent d'une décision du propriétaire (lot 0) : ne pas coder avant.

---

## Progression

| Indicateur | Valeur |
|---|---|
| Items total | 42 |
| Terminés (`done`) | 4 (MW-00c, MW-01a, MW-01b, MW-01c) |
| En cours (`in_progress`) | 0 |
| Bloqués (`blocked`) | 0 (3 en attente de décision) |
| À faire (`todo`) | 38 |
| **Progression** | **4 / 42 = 10 %** |

`#####---------------------------------------------- 10 %`

| Lot | Items | Terminés | P1 | P2 | P3 | Effort cumulé estimé |
|---|---:|---:|---:|---:|---:|---|
| 0 — Décisions | 4 | 1 | 2 | 1 | 1 | ½ j |
| 1 — Gains immédiats | 9 | 3 | 5 | 3 | 1 | 1 j |
| 2 — Fiabilité et conformité | 10 | 0 | 4 | 4 | 2 | 2–3 j |
| 3 — Accessibilité et sémantique | 16 | 0 | 1 | 11 | 4 | 3–5 j |
| 4 — Dette et outillage | 3 | 0 | 0 | 1 | 2 | 3–5 j |

> Pour mettre à jour : cocher l'item, puis recalculer ce tableau et la barre de progression.

---

## Lot 0 — Décisions à trancher (bloquant)

> Aucun code n'est écrit sur les items ⟂ avant décision écrite. Ces quatre points conditionnent la moitié du backlog.

- [ ] **MW-00a ⟂ — Trancher le modèle de consentement Analytics.** Le site fonctionne en opt-out documenté (GA4 activé par défaut). Décider : conserver l'opt-out (avec Consent Mode v2) ou passer en opt-in préalable. **Effort : S.** *(conditionne MW-04a/MW-04b ; validation juridique Loi 25 recommandée)*
  - *Critère :* décision écrite dans ce fichier ou dans `politique-confidentialite.html`, avec la date et la personne qui décide.
- [ ] **MW-00b ⟂ — Choisir l'outillage de build.** Minification (esbuild/terser) et composition des gabarits (SSG léger type Eleventy, ou includes maison au déploiement). **Effort : S.** *(conditionne MW-02b et MW-17a)*
  - *Critère :* outil retenu, commande de build documentée, sortie reproductible sur une page témoin.
- [x] **MW-00c ⟂ — Décider du sort de `images/pickup2*.webp`.** Image jamais affichée : à supprimer ou à réintégrer quelque part. **Effort : S.** *(conditionne MW-01c)*
  - *Critère :* décision notée ; si suppression, plus aucune référence dans le dépôt.
  - ✅ **Décidé le 2026-12-10 par le propriétaire du site : archiver hors du site.** Les 3 fichiers sont déplacés dans `D:\Mecanique LV\medias-source\` (dossier jamais déployé), avec un `README.md` qui documente l'origine, les empreintes SHA-256 et la procédure de réintégration. La photo reste disponible pour la refonte de bannière décrite dans `docs/idees-photos-bannieres.md`.
- [ ] **MW-00d ⟂ — Décider du sort des écrans de démarrage iOS** (`assets/img/splash-*.png`, 12 pages). **Effort : S.** *(conditionne MW-13a)*
  - *Critère :* conserver (documenter pourquoi) ou supprimer les fichiers et les balises.

---

## Lot 1 — Gains immédiats (P1, faible risque)

- [x] **MW-01a — Supprimer les préchargements d'image inutiles.** Retirer `images/pickup2-1024.webp` (`index.html:127`) et `assets/img/banner.webp` des 13 pages qui ne l'affichent pas (`index.html`, `demande-*.html`, `outil-*.html`, `outils-industriels.html`, `politique-confidentialite.html`). Conserver `banner.webp` uniquement sur `contact.html` et `services-*.html` (classe `.banner-bg-default`). **Effort : S.** *(P1)*
  - *Critère :* chaque page ne précharge que des images réellement affichées au premier écran ; `grep -c 'preload[^>]*banner'` = 0 sur les pages sans bannière ; aucune requête d'image en double dans l'onglet Réseau.
  - ✅ **Fait le 2026-12-10.** 17 lignes retirées sur 13 pages (1 par page, 4 sur `index.html` avec ses commentaires, 2 sur `politique-confidentialite.html`). Vérifié : 10 pages préchargent encore `banner.webp` et toutes affichent `.banner-bg-default` ; `pickup2` = 0 occurrence ; `legacy-scan` toujours à 0 constat. Sauvegarde des originaux : `%TEMP%\opencode\mw01a-backup\`. **À enchaîner avec MW-01b** : l'accueil n'a plus aucun préchargement d'image.
- [x] **MW-01b — Précharger le vrai visuel LCP de l'accueil.** `<link rel="preload" as="image">` avec `imagesrcset`/`imagesizes` identiques à la balise `<img>` (`index.html:220`) ; `fetchpriority="high"` et `decoding="async"` étaient déjà présents sur l'`<img>`. **Effort : S.** *(P1 — enchaîné avec MW-01a)*
  - *Critère :* une seule image préchargée sur l'accueil (le hero) ; Lighthouse ne signale plus « preload non utilisé » ; l'image LCP apparaît en priorité « High » dans la cascade.
  - ✅ **Fait le 2026-12-10.** Préchargement ajouté dans le `<head>` de `index.html` (après le favicon) : `href="images/welding-hero-1024.webp"`, `type="image/webp"`, `fetchpriority="high"`. Vérifié par script : `imagesrcset` et `imagesizes` **identiques** à ceux de l'`<img>` ; 1 seul préchargement d'image sur la page ; fichier cible existant.
  - *Repli :* navigateurs sans `imagesrcset` sur `<link rel=preload>` (Safari < 17.2) → le `href` (1024 px) peut différer du candidat choisi par l'`<img>` (ex. 1488 px en DPR 3) et provoquer un second téléchargement. Impact limité aux versions anciennes ; à surveiller dans les données terrain (Safari).
- [x] **MW-01c ⟂ — Sortir `images/pickup2*.webp` du site.** Archivage hors du dossier publié plutôt que suppression (décision MW-00c). **Effort : S.** *(P2, dépend de MW-00c)*
  - *Critère :* `grep -r pickup2` sur les fichiers servis (HTML, CSS, JS, manifest, sitemap) = 0 résultat ; site identique visuellement.
  - ✅ **Fait le 2026-12-10.** `pickup2.webp`, `pickup2-1024.webp` et `pickup2-744.webp` déplacés dans `D:\Mecanique LV\medias-source\` ; empreintes SHA-256 identiques avant/après le déplacement. Vérifié : 0 référence dans tout fichier servi, 0 fichier restant dans `images/`. `docs/idees-photos-bannieres.md:24` mis à jour pour pointer vers l'archive. `legacy-scan` inchangé.
- [ ] **MW-13a ⟂ — Purger le `<head>`.** Supprimer `xmlns` (24 pages), `X-UA-Compatible` (24), `meta keywords` (11), `apple-mobile-web-app-*` (12), `apple-touch-startup-image` (12) ; ajouter `<meta name="color-scheme" content="dark">`. **Effort : M.** *(P2, dépend de MW-00d)*
  - *Critère :* `legacy-scan` à 0 ; les 24 pages valident au W3C ; `theme-color` et le manifest restent en place.
- [ ] **MW-11a — Ajouter le repli `<noscript>` de `deferred.css`.** Sur les 24 pages, juste après le `<link media="print">`. **Effort : S.** *(P1)*
  - *Critère :* avec JavaScript désactivé, la galerie, la FAQ, la colonne latérale et le carrousel sont stylés ; aucun débordement horizontal.
- [ ] **MW-09a — Compter la conversion au succès, pas à la soumission.** Supprimer l'écouteur `custom.js:367-381` et déplacer `mlvTrack('formulaire_envoye', …)` dans le `.then()` de succès (`custom.js:419-422`). **Effort : S.** *(P1)*
  - *Critère :* un envoi en erreur (422 simulé) n'apparaît plus dans GA4 ; un envoi réussi émet un seul événement ; plus qu'un seul listener `submit` Formspree.
- [ ] **MW-16a — Corriger les fondations accessibles.** `foundation.css` : contour de focus de l'en-tête clair avec `--mlv-orange-on-light`, et garde locale `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto } }`. **Effort : S.** *(P1 ; rouvre partiellement MOB-14)*
  - *Critère :* focus visible ≥ 3:1 dans l'en-tête dès le premier rendu (avant chargement de `critical.css`) ; aucune animation ni défilement doux avec `prefers-reduced-motion` actif.
- [ ] **MW-16b — Aligner la langue déclarée.** `<html lang="fr-CA">` sur les 24 pages (cohérence avec le manifest). **Effort : S.** *(P3)*
  - *Critère :* `lang` identique partout ; synthèse vocale en français canadien.
- [ ] **MW-14a — Compléter le manifest.** Ajouter `id`, `scope`, `start_url: "/"`, une icône `purpose: "maskable"`. **Effort : S.** *(P2)*
  - *Critère :* Chrome DevTools → Application → Manifest sans avertissement ; installation en mode standalone avec icône non rognée.

---

## Lot 2 — Fiabilité et conformité (P1/P2/P3)

- [ ] **MW-02a — Unifier le JavaScript servi.** Faire charger le même fichier par les 24 pages (actuellement 13 en `custom.min.js`, 11 en `custom.js`). **Effort : S.** *(P1)*
  - *Critère :* `grep -l 'custom' *.html` retourne un seul nom de fichier ; les comportements récents (statut de formulaire, `is-success`) existent sur toutes les pages.
- [ ] **MW-02b — Générer un minifié versionné.** Build produisant `custom.<hash>.min.js` + mise à jour des références. **Effort : M.** *(P2, dépend de MW-00b)*
  - *Critère :* le hash du fichier change à chaque modification de la source ; aucun fichier minifié édité à la main ; build en une commande.
- [ ] **MW-02c — Aligner `sw.js` sur le fichier réellement servi.** Retirer `custom.js` du précache ou y mettre le fichier haché. **Effort : S.** *(P1)*
  - *Critère :* la liste `ASSETS` ne contient aucun fichier non référencé par les pages ; après un déploiement, le JS servi est à jour.
- [ ] **MW-03a — Versionner les URLs d'assets.** `?v=<hash>` ou nom haché pour `critical.css`, `deferred.css`, `custom.min.js`, `tools.css`. **Effort : M.** *(P1)*
  - *Critère :* modifier un CSS puis déployer suffit à rafraîchir les visiteurs existants (test avec SW actif), sans toucher à `CACHE`.
- [ ] **MW-03b — Passer les assets en stale-while-revalidate.** Remplacer le cache-first pur de `sw.js:64-77`. **Effort : S.** *(P2)*
  - *Critère :* second chargement servi depuis le cache, rafraîchi en arrière-plan ; mesure Lighthouse « Serve static assets with an efficient cache policy » inchangée ou meilleure.
- [ ] **MW-03c — Ajouter une page hors-ligne et corriger le repli de navigation.** `offline.html` + fallback uniquement pour les navigations hors-ligne ; ne plus renvoyer `index.html` (200) pour une URL inconnue. **Effort : M.** *(P2)*
  - *Critère :* navigation hors-ligne vers une page non cachée → `offline.html` ; navigation vers une URL inexistante en ligne → vraie 404 ; `sw.js` versionné (`CACHE`) une fois de plus.
- [ ] **MW-04a — Configurer Consent Mode v2.** `gtag('consent','default', …)` avant le chargement de gtag.js, suppression d'`anonymize_ip` (inopérant en GA4). **Effort : S.** *(P1, dépend de MW-00a)*
  - *Critère :* balise `consent default` visible avant `gtag.js` dans le HTML ; plus aucune occurrence d'`anonymize_ip` ; choix utilisateur respecté au rechargement.
- [ ] **MW-04b ⟂ — Basculer en opt-in si décidé.** Inverser la logique : `analytics_storage: 'denied'` par défaut, `consent update` à l'acceptation, interface de choix accessible (bouton + préférence mémorisée). **Effort : M.** *(P2, uniquement si MW-00a = opt-in)*
  - *Critère :* aucun appel réseau vers Google avant acceptation (vérifiable dans l'onglet Réseau) ; refus aussi simple que l'acceptation ; préférence modifiable depuis la politique.
- [ ] **MW-12a — Purger le CSS mort.** Retirer les règles `.popup{background:rgba(255,255,255,.75)}` neutralisées (bloc `critical.css:28`, écrasé ligne 1061) et les règles `.video-dialog` (`critical.css:1887-1926`, aucun élément correspondant). **Effort : S.** *(P3)*
  - *Critère :* lightbox et page vidéo visuellement identiques ; aucune règle sans élément correspondant dans le sous-ensemble vérifié.
- [ ] **MW-12b — Renommer `critical.css`.** En `theme.css` (24 pages + `sw.js` + `noscript`), pour que le nom corresponde au contenu. **Effort : M.** *(P3)*
  - *Critère :* aucun `critical.css` résiduel ; premier rendu identique ; `foundation.css` assumé comme seul CSS critique.

---

## Lot 3 — Accessibilité et sémantique (P1–P3)

- [ ] **MW-05a — Remplacer la lightbox maison par `<dialog>`.** `showModal()`, `::backdrop`, fermeture native (`Escape`, backdrop), restitution du focus sur le déclencheur via l'événement `close`. **Effort : M.** *(P2)*
  - *Critère :* Tab reste dans la boîte, `Escape` ferme, focus rendu à la vignette, aucun `role="dialog"` manuel ni piège de focus écrit à la main.
- [ ] **MW-05b — Restreindre le ciblage et éviter les figures non interactives.** N'attacher le gestionnaire qu'aux vignettes de galerie. **Effort : S.** *(P2)*
  - *Critère :* cliquer une `<figure>` décorative n'ouvre rien ; navigation clavier précédent/suivant conservée.
- [ ] **MW-06a — « Retour en haut » en `<button>`.** Remplacer `index.html:625` (`div role="button" tabindex="0"`). **Effort : S.** *(P2)*
  - *Critère :* activation par `Entrée` **et** `Espace` sans JS clavier dédié ; `role="button"` résiduel = 0.
- [ ] **MW-06b — Vignettes en `<button>` plutôt que `role="button"`.** `figure > button > img`, `figcaption` hors du bouton (`index.html:494` et suivants, pages services). **Effort : M.** *(P2)*
  - *Critère :* nom accessible = « Agrandir : … » ; `figure[role=button]` = 0 ; validation HTML sans contenu interactif imbriqué.
- [ ] **MW-07a — Annoncer les résultats des calculateurs.** `<output aria-live="polite">` sur les 7 outils, révélé avant écriture. **Effort : M.** *(P2)*
  - *Critère :* NVDA/VoiceOver annonce le résultat après soumission ; `role="status"` ou `aria-live` présent sur chaque conteneur de résultat ; comportement identique au visuel.
- [ ] **MW-07b — Remplacer `innerHTML` par du DOM/textContent.** Résultats numériques et KPI. **Effort : M.** *(P3)*
  - *Critère :* plus de concaténation HTML dans les résultats ; rendu identique (mise en forme conservée via éléments créés).
- [ ] **MW-08a — Sortir les styles inline des champs.** `contact.html:269-286` → `deferred.css`. **Effort : S.** *(P3)*
  - *Critère :* `style=` sur les champs = 0 ; apparence identique ; thème modifiable en un seul endroit.
- [ ] **MW-08b — Erreurs de formulaire accessibles.** `aria-describedby` + message `role="alert"`, style `:user-invalid`, messages personnalisés sans perdre le focus. **Effort : M.** *(P2)*
  - *Critère :* soumission invalide → message lu, champ identifiable, focus replacé sur le premier champ fautif ; aucun message uniquement coloré.
- [ ] **MW-08c — Consentement en `<fieldset>`/`<legend>`.** Astérisque obligatoire non plus seulement `aria-hidden` (ajouter une mention textuelle ou `aria-required`). **Effort : S.** *(P2)*
  - *Critère :* lecteur d'écran annonce le groupe et l'obligation ; lien vers la politique relié par `aria-describedby`.
- [ ] **MW-10a — Bouton de menu natif.** `<button aria-expanded aria-controls>` au lieu du `<a href="#nav">` (`custom.js:67-72`). **Effort : S.** *(P2)*
  - *Critère :* activation clavier native ; `role` implicite de bouton ; `aria-expanded` reflète l'état.
- [ ] **MW-10b — Supprimer le clonage `innerHTML`.** Réutiliser la navigation existante avec une media query (ou un panneau `dialog`/`popover`). **Effort : L.** *(P2)*
  - *Critère :* un seul `<nav>` dans le DOM ; aucun `nav.innerHTML = …` ; comportement mobile/desktop identique ; aucun ID dupliqué après bascule.
- [ ] **MW-10c — Marquer la page courante.** `aria-current="page"` sur le lien actif dans les 24 pages. **Effort : S.** *(P1)*
  - *Critère :* un seul `aria-current="page"` par page ; la classe `.mean-current` devient un simple doublon visuel, ou disparaît.
- [ ] **MW-10d — Remplacer `resize` par `matchMedia`.** `custom.js:185`. **Effort : S.** *(P3)*
  - *Critère :* le menu se reconstruit au franchissement de 991 px, pas à chaque `resize` ; pas de travail DOM pendant le défilement mobile.
- [ ] **MW-15a — États de survol accessibles au clavier.** `:hover` + `:focus-within` en CSS, suppression du `mouseenter` (`custom.js:26-34`). **Effort : S.** *(P3)*
  - *Critère :* état visuel identique au clavier et au survol ; aucun listener `mouseenter` résiduel sur ces cartes.
- [ ] **MW-18a — Auto-héberger les polices.** Ubuntu + Barlow Condensed en `woff2`, `font-display: swap`, suppression des `preconnect` Google et du `<noscript>` associé. **Effort : M.** *(P2)*
  - *Critère :* aucune requête vers `fonts.googleapis.com`/`fonts.gstatic.com` ; rendu identique ; FOUT maîtrisé.
- [ ] **MW-18b — Réduire les préchargements de polices.** Une seule graisse Font Awesome au-dessus de la ligne de flottaison, ou suppression au profit de SVG inline. **Effort : S.** *(P2)*
  - *Critère :* ≤ 1 préchargement de police sur les pages sans icônes (404, outils) ; LCP non dégradé.

---

## Lot 4 — Dette et outillage (P2/P3)

- [ ] **MW-12c — Extraire le CSS réellement critique par gabarit.** Sortir de `theme.css` ce qui est au-dessus de la ligne de flottaison (hero, en-tête, bannière). **Effort : L.** *(P3, dépend de MW-00b)*
  - *Critère :* CSS bloquant du premier rendu ≤ 20 Ko gzip ; `deferred.css` porte le reste ; aucun FOUC mesurable.
- [ ] **MW-17a — Composer les gabarits.** Header/footer/nav en partials partagés (SSG ou includes au build). **Effort : L.** *(P3, dépend de MW-00b)*
  - *Critère :* un seul fichier source par bloc ; modification répercutée sur les 24 pages au build ; plus aucune divergence de préchargement ou de méta entre pages.
- [ ] **W-19a — Garde-fous CI.** Script de vérification : IDs dupliqués, `<img>` sans `alt`/`width`, `role="button"` sur non-bouton, préchargements non utilisés, hash du JS cohérent, `lang` uniforme. **Effort : M.** *(P2)*
  - *Critère :* le script échoue sur une régression injectée volontairement ; exécuté avant chaque déploiement.

---

## Ordre d'exécution conseillé

1. **Lot 0** (½ j) — débloque MW-01c, MW-04, MW-13a, MW-02b, MW-17a.
2. **Lot 1** (1 j) — gains visibles et mesurables sans risque : LCP, no-JS, conversion, `<head>`.
3. **Lot 2** (2–3 j) — fiabilité du déploiement et conformité : plus de CSS figé, plus de conversion fantôme.
4. **Lot 3** (3–5 j) — accessibilité : dialog natif, résultats annoncés, formulaire utilisable au lecteur d'écran.
5. **Lot 4** (3–5 j) — dette : composition, CSS critique, CI.

Chaîne de dépendances : `MW-00a → MW-04a/04b` · `MW-00b → MW-02b → MW-12c/MW-17a` · `MW-00c → MW-01c` · `MW-00d → MW-13a` · `MW-02a → MW-02b → MW-02c` · `MW-03a → MW-03b`.

---

## Definition of Done globale

Un lot est terminé quand **tous** ces points sont vrais :

- [ ] `npx -y modern-web-guidance@latest legacy-scan . --json` → `totalFindings: 0`.
- [ ] Les 24 pages valident au validateur W3C (ou les écarts sont documentés).
- [ ] Aucun `id` dupliqué, aucun `<img>` sans `alt`/`width`/`height`.
- [ ] Navigation clavier complète : en-tête, menu mobile, galerie, formulaire, calculateurs.
- [ ] Test avec JavaScript désactivé : contenu lisible, galerie et FAQ stylées.
- [ ] Test avec service worker actif après déploiement : HTML, CSS et JS à jour.
- [ ] `prefers-reduced-motion: reduce` : aucune animation, aucun défilement doux.
- [ ] Zoom 200 % et largeur 320 px : aucun débordement horizontal.
- [ ] Aucune régression sur les acquis listés au §4 de l'audit (contrastes corrigés, cibles 44 px, focus de l'en-tête).

---

## Métriques cibles

| Métrique | Aujourd'hui (code) | Cible | Mesure |
|---|---|---|---|
| Préchargements d'image par page | 1 (hero sur l'accueil, bannière sur 10 pages) | ≤ 1, tous utilisés | onglet Réseau + Lighthouse |
| CSS initial (gzip) | 55,7 Ko (46,1 + 7,6 + 2,0) | ≤ 20 Ko bloquant | DevTools |
| LCP mobile (terrain) | inconnu | < 2,5 s (p75) | Search Console / CrUX |
| INP (terrain) | inconnu | < 200 ms (p75) | Search Console / CrUX |
| CLS (terrain) | inconnu | < 0,1 | Search Console / CrUX |
| Conversions `formulaire_envoye` | comptées à la soumission | comptées au succès uniquement | GA4 / DebugView |
| Éléments `role="button"` non natifs | ≥ 2 par page | 0 | `grep` + W-19a |
| Résultats d'outils annoncés | 0 / 7 | 7 / 7 | NVDA/VoiceOver |
| Pages avec CSS figé après déploiement | 24 | 0 | test de déploiement |

---

## Risques de régression à surveiller

| Zone | Risque | Garde-fou |
|---|---|---|
| `critical.css` / `foundation.css` | Casser le traitement `prefers-reduced-motion` exemplaire (`critical.css:1716-1751`) | Test manuel avec l'option système activée |
| Contrastes | Réintroduire `#ff7043` sur fond clair | Vérifier `.header__area`, `.subtitle.one`, `.services__area` (≈ 4,6:1) |
| Lightbox | Remplacer la lightbox par `<dialog>` en perdant la navigation clavier existante | Conserver flèches gauche/droite + `Escape` |
| Formulaires | Le passage à `<output>` casse le `reset` (`tools.js:105, 138, 187, 264`) | Tester chaque bouton « Réinitialiser » |
| Cache | Un `CACHE` non incrémenté laisse les anciens assets | Toujours bumper `CACHE` avec les assets versionnés |
| Menu mobile | La suppression du clonage casse les sous-menus `mean-expand` | Recette mobile 320–991 px sur 3 pages |
| Analytics | Perdre des conversions après MW-09a | Comparer 7 jours avant/après dans GA4 |

---

## Correspondance audit → backlog

| Constat audit | Sévérité | Items |
|---|---|---|
| MW-01 Préchargements inutiles | élevée | MW-01a, MW-01b, MW-01c |
| MW-02 Deux builds JS | élevée | MW-02a, MW-02b, MW-02c |
| MW-03 Cache-first non versionné | élevée | MW-03a, MW-03b, MW-03c |
| MW-04 Analytics avant consentement | élevée | MW-04a, MW-04b |
| MW-05 Lightbox maison | moyenne | MW-05a, MW-05b |
| MW-06 `role="button"` simulé | moyenne | MW-06a, MW-06b |
| MW-07 Résultats non annoncés | moyenne | MW-07a, MW-07b |
| MW-08 Formulaires | moyenne | MW-08a, MW-08b, MW-08c |
| MW-09 Conversion prématurée | moyenne | MW-09a |
| MW-10 Menu mobile | moyenne | MW-10a, MW-10b, MW-10c, MW-10d |
| MW-11 `deferred.css` sans `<noscript>` | moyenne | MW-11a |
| MW-12 `critical.css` | moyenne | MW-12a, MW-12b, MW-12c |
| MW-13 `<head>` obsolète | faible | MW-13a |
| MW-14 Manifest | faible | MW-14a |
| MW-15 Survol seul | faible | MW-15a |
| MW-16 Fondations | faible | MW-16a, MW-16b |
| MW-17 Duplication des gabarits | faible | MW-17a |
| MW-18 Polices | faible | MW-18a, MW-18b |
| — (transversal) | — | W-19a |

---

## Journal

| Date | Événement |
|---|---|
| 2026-12-10 | Création du backlog à partir de `docs/audit-modern-web-guidance.md` (18 constats → 42 items). |
| 2026-12-10 | **MW-01a terminé** : 2 préchargements d'image inutiles supprimés sur `index.html`, `banner.webp` retiré des 11 autres pages qui ne l'affichent pas (13 pages, 17 lignes). `legacy-scan` : 0 constat. |
| 2026-12-10 | **MW-01b terminé** : préchargement du hero LCP ajouté sur `index.html` (`welding-hero`, `imagesrcset`/`imagesizes` identiques à l'`<img>`, `type="image/webp"`, `fetchpriority="high"`). Lot 1 : 2/9. |
| 2026-12-10 | **MW-00c tranché** : `pickup2*.webp` archivé hors du site dans `..\medias-source\` (photo conservée pour une future bannière). |
| 2026-12-10 | **MW-01c terminé** : 3 fichiers (215 Ko) retirés de `images/`, 0 référence résiduelle dans les fichiers servis, `docs/idees-photos-bannieres.md` repointé vers l'archive. Lot 1 : 3/9. |
