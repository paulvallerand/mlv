# Audit « web moderne » — mecanicelucv.com

**Site audité :** `D:\Mecanique LV\mlv` (24 pages HTML statiques)
**Date :** 2026-12-10
**Périmètre :** performance et Core Web Vitals, sémantique HTML et accessibilité, dialogues et gestion du focus, formulaires, navigation mobile, cache/PWA, hygiène du `<head>`, mesure d'audience.
**Hors périmètre :** référencement éditorial, contenu, sécurité serveur, design visuel.
**Références :** les `fichier:ligne` renvoient à l'état du dépôt au 2026-12-10, avant application des correctifs. L'avancement est suivi dans [`backlog-modern-web-guidance.md`](backlog-modern-web-guidance.md).

---

## 1. Méthode

| Étape | Outil | Résultat |
|---|---|---|
| Balayage des motifs obsolètes | `modern-web-guidance legacy-scan . --json` | **0 constat** sur 34 fichiers, 52 règles, 38 guides |
| Revue manuelle du code | lecture ciblée HTML/CSS/JS | 18 constats (voir §3) |
| Calcul des contrastes | formule WCAG 2.x | ratios vérifiés sur les paires de couleurs réellement utilisées |
| Poids des ressources | mesure locale + gzip | voir §2 |

Le scanner ne détecte que les motifs qu'il connaît : l'absence de constat ne vaut pas conformité. Les constats ci-dessous viennent donc de la lecture du code, confrontée aux recommandations des guides *dialog*, *forms*, *accessibility*, *performance*, *html*, *navbar*, *optimize-image-priority*, *optimize-preload-priority*, *color*, *motion*.

**Limite importante :** aucune donnée terrain (CrUX / Search Console) ni exécution Lighthouse n'a été fournie. Les constats de performance sont déduits du code et des poids mesurés, pas d'une mesure d'utilisateurs réels.

---

## 2. Poids mesurés

| Ressource | Brut | gzip |
|---|---:|---:|
| `assets/css/critical.css` | 245,4 Ko | 46,1 Ko |
| `assets/css/deferred.css` | 32,0 Ko | 7,6 Ko |
| `assets/css/foundation.css` | 6,1 Ko | 2,0 Ko |
| `assets/js/custom.min.js` | 13,2 Ko | 4,0 Ko |
| `assets/js/tools.js` | 26,6 Ko | 6,3 Ko |
| `assets/js/swiper-bundle.min.js` | 151,0 Ko | 42,5 Ko |
| `images/welding-hero.webp` (1488 px) | 347,8 Ko | — |
| `images/welding-hero-1024.webp` | 104,5 Ko | — |
| `images/welding-hero-744.webp` | 60,2 Ko | — |
| `assets/img/banner.webp` | 117,8 Ko | — |
| `images/pickup2*.webp` (3 variantes) | 50–96 Ko | — (archivés hors site, MW-01c) |

Le hero de l'accueil a `sizes="… 500px"` : le navigateur choisit normalement `welding-hero-744.webp` (60 Ko) en DPR 1. **Le LCP n'est donc pas plombé par le poids du hero, mais par les préchargements concurrents** (§3, MW-01).

---

## 3. Constats

### Synthèse

| Sévérité | Nombre | IDs |
|---|---:|---|
| Élevée | 4 | MW-01 → MW-04 |
| Moyenne | 8 | MW-05 → MW-12 |
| Faible | 6 | MW-13 → MW-18 |

---

### MW-01 — Deux préchargements d'image inutiles, aucun pour le vrai visuel LCP

**Sévérité : élevée** — Performance / LCP

**Constat.** Avant correctif, `index.html` déclarait deux préchargements d'image :

- `index.html:127` (état d'origine) → `images/pickup2-1024.webp` (+ `imagesrcset` 744/1024/1488)
- `index.html:129` (état d'origine) → `assets/img/banner.webp` avec `fetchpriority="high"`

alors que le visuel LCP réel est chargé par une balise `<img>` classique, `index.html:220` → `images/welding-hero.webp`, sans préchargement correspondant (`fetchpriority="high"` et `decoding="async"` étaient déjà présents sur l'`<img>`).

Or :

- `pickup2` n'est utilisé **nulle part** dans le site (une seule occurrence : ce préchargement) ;
- `banner.webp` n'est utilisé que comme `background-image` via la classe `.banner-bg-default` (`critical.css:2022`), présente uniquement sur `contact.html` et les `services-*.html` ;
- l'accueil affiche un hero `<img>` classique, sans préchargement correspondant.

Résultat : deux images inutiles (≈ 74 Ko + 118 Ko) sont mises en file haute priorité avant le visuel réellement affiché. Sur mobile lent, elles retardent le LCP et consomment de la data.

Par ailleurs, 13 pages préchargent `banner.webp` sans jamais l'afficher : `index.html`, `demande-*.html`, `outil-*.html` (7), `outils-industriels.html`, `politique-confidentialite.html` (ex. `demande-fabrication.html:21`). Sur ces pages, le préchargement est intégralement gaspillé.

**Correctif recommandé.**

1. Supprimer le préchargement `pickup2` (et les fichiers `images/pickup2*.webp` s'ils ne sont plus utilisés).
2. Supprimer `banner.webp` du `<head>` de toutes les pages qui n'ont pas `.banner-bg-default`.
3. Sur l'accueil, précharger **uniquement** le hero LCP, avec le même `imagesrcset`/`imagesizes` que la balise `<img>` :

```html
<link rel="preload" as="image"
      href="images/welding-hero-1024.webp"
      imagesrcset="images/welding-hero-744.webp 744w,
                   images/welding-hero-1024.webp 1024w,
                   images/welding-hero.webp 1488w"
      imagesizes="(max-width: 991px) 100vw, 500px"
      type="image/webp" fetchpriority="high">
```

4. Conserver `fetchpriority="high"` sur la balise `<img>` (déjà présent) et ne pas y ajouter `loading="lazy"` : le hero doit rester en chargement immédiat.

**Support / repli.** `fetchpriority` et `imagesrcset` sur `<link rel=preload>` sont Baseline. Sur les navigateurs plus anciens, le préchargement reste un indice : aucune dégradation fonctionnelle, juste une priorisation moins fine. Ne jamais dépasser 1–2 préchargements d'image, et jamais précharger une image hors du premier écran.

**État au 2026-12-10.** Les trois volets sont appliqués (MW-01a, MW-01b, MW-01c) : préchargements inutiles retirés sur 13 pages, hero préchargé sur l'accueil, `pickup2*.webp` archivé dans `../medias-source/` (photo conservée pour une future bannière, voir `docs/idees-photos-bannieres.md`).

---

### MW-02 — Deux builds JS divergents et un service worker qui précache le mauvais fichier

**Sévérité : élevée** — Fiabilité / cache

**Constat.**

- `assets/js/custom.js` (22,7 Ko, modifié le 2026-12-02) est la source à jour ;
- `assets/js/custom.min.js` (13,6 Ko, modifié le 2026-11-26) est une version antérieure : il ne contient pas `mlv-tool__status`, `is-success`, `is-error`, ni le message « Votre demande a bien été envoyée » ;
- 13 pages chargent `custom.min.js` (`index.html`, `contact.html`, `services-*.html`, `404.html`, `politique-confidentialite.html`, `notre-mission.html`) ;
- 11 pages chargent `custom.js` (`demande-*.html`, `outil-*.html`, `outils-industriels.html`) ;
- `sw.js:24` précache `./assets/js/custom.js` — soit le fichier que la majorité des pages **ne charge pas**.

Conséquence : les correctifs récents (validation, statut de formulaire, menu) ne sont pas déployés sur les pages les plus visitées, et le service worker met en cache un fichier inutilisé (poids mort + confusion de maintenance).

**Correctif recommandé.**

- Garder une seule source de vérité et générer le minifié à la construction (esbuild/terser), avec un nom versionné : `custom.<hash>.min.js`.
- Faire référencer **le même** fichier par toutes les pages.
- Aligner `sw.js` sur ce fichier (ou le retirer du précache s'il est versionné).
- Ajouter un test CI trivial : le hash du minifié doit correspondre à celui de la source.

**Support / repli.** Sans objet (outillage).

---

### MW-03 — Cache-first sur les assets sans versionnement : CSS/JS figés après déploiement

**Sévérité : élevée** — Cache / déploiement

**Constat.** `sw.js:64-77` sert tous les assets non-HTML en **cache-first** et les met en cache à la volée. Les pages référencent `assets/css/critical.css`, `assets/css/deferred.css`, `assets/js/custom.min.js` **sans paramètre de version** (`index.html:142,145`, `contact.html:157`). Le nom du cache (`CACHE = 'mlv-v14'`, `sw.js:2`) est la seule invalidation.

Donc : dès qu'un visiteur a chargé le site une fois, un déploiement de CSS/JS **ne lui parvient pas** tant que `CACHE` n'est pas incrémenté manuellement — et le HTML, lui, est network-first (`sw.js:51-60`), ce qui peut produire un HTML neuf avec un CSS ancien.

**Correctif recommandé.**

1. Versionner les URLs d'assets (`?v=<hash>` ou nom de fichier haché) : l'invalidation devient automatique.
2. Passer les assets en **stale-while-revalidate** plutôt qu'en cache-first pur :

```js
// assets : réponse cache immédiate + rafraîchissement en arrière-plan
e.respondWith(
  caches.match(req).then((cached) => {
    const network = fetch(req).then(async (res) => {
      if (res && res.status === 200) {
        const c = await caches.open(CACHE);
        await c.put(req, res.clone());
      }
      return res;
    }).catch(() => cached);
    return cached || network;
  })
);
```

3. Ajouter une page de repli hors-ligne (`offline.html`) et l'utiliser dans le `catch` des navigations, au lieu de renvoyer `index.html` pour n'importe quelle URL (`sw.js:59`) — actuellement une page absente du cache renvoie l'accueil avec un code 200, ce qui fausse le comportement attendu d'une 404.

**Support / repli.** SW et Cache API sont Baseline. Sans SW (navigation privée Firefox, HTTP non sécurisé), le site fonctionne normalement : aucune dépendance fonctionnelle.

---

### MW-04 — Google Analytics chargé avant tout consentement, avec une option inopérante

**Sévérité : élevée** — Conformité (Loi 25) / vie privée

**Constat.** `assets/js/consent.js:2-5` documente explicitement le choix : « Google Analytics est activé par défaut ». Le script GA4 est injecté au chargement (`consent.js:19-33`), avant toute interaction. La politique de confidentialité (`politique-confidentialite.html:173,193`) confirme ce fonctionnement et propose un opt-out.

Deux réserves techniques :

- `anonymize_ip: true` (`consent.js:29`) est **ignoré en GA4** (l'option n'existe plus, l'IP n'est plus stockée) : elle donne une fausse impression de protection ;
- aucun **Consent Mode v2** n'est configuré, donc aucun signal `analytics_storage: denied` n'est transmis à Google avant le choix de l'utilisateur.

**Correctif recommandé.** Le choix « opt-out » relève d'une décision d'affaires à valider avec un juriste. Techniquement, quelle que soit la décision :

```html
<script>
  // Doit précéder le chargement de gtag.js
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: '<granted|denied selon la politique retenue>'
  });
</script>
```

Et supprimer `anonymize_ip`. Si le consentement préalable est retenu, inverser la logique : `analytics_storage: 'denied'` par défaut et `gtag('consent','update',{analytics_storage:'granted'})` après acceptation.

**Support / repli.** Consent Mode v2 est indépendant du navigateur (côté Google). Sans JS, aucun script de mesure n'est chargé : comportement sûr.

---

### MW-05 — Visionneuse de galerie : `role="dialog"` maison + piège de focus manuel

**Sévérité : moyenne** — Accessibilité / dialogue

**Constat.** `custom.js:438-690` construit une lightbox avec `role="dialog"`, `aria-modal`, un piège de focus écrit à la main (`custom.js:494-512`), la restauration du focus (`lastFocus`) et la gestion d'`Escape`. C'est fonctionnel, mais c'est ~250 lignes à maintenir pour reproduire ce que la plateforme fait nativement : focus piégé, `inert` du reste du document, restitution du focus, fermeture par `Escape`, empilement des dialogues.

De plus, le gestionnaire de clic est posé sur **toutes** les `<figure>` de la page (`custom.js:450`), y compris celles qui ne sont pas des vignettes de galerie.

**Correctif recommandé.** Utiliser `<dialog>` + `showModal()` :

```html
<dialog id="lightbox" aria-label="Aperçu de la photo">
  <button type="button" class="lightbox__close" data-close>Fermer</button>
  <img id="lightbox-img" alt="">
</dialog>
```

```js
const dlg = document.querySelector('#lightbox');
dlg.showModal();                 // piège de focus + inert + Escape natifs
dlg.addEventListener('close', () => trigger.focus()); // focus rendu au déclencheur
```

```css
#lightbox::backdrop { background: rgb(3 4 4 / .94); }
```

Ne cibler que les figures de galerie (`document.querySelectorAll('.gallery figure, .mlv-project')`).

**Support / repli.** `<dialog>` est Baseline depuis 2022 (Chrome 37, Firefox 98, Safari 15.4). Les attributs `closedby` et `commandfor`/`command` sont plus récents : les utiliser en amélioration progressive, avec un simple écouteur de clic sur le backdrop et `dlg.close()` comme repli — ce qui est déjà le comportement actuel.

---

### MW-06 — Éléments interactifs simulés avec `role="button"`

**Sévérité : moyenne** — Sémantique / accessibilité

**Constat.**

- `index.html:494` (et suivants) : `<figure class="mlv-project" tabindex="0" role="button" aria-label="Agrandir : …">`
- `index.html:625` : `<div class="scroll-up scroll-one" role="button" tabindex="0" aria-label="Retour en haut de la page">`

Un `role="button"` sur un élément non natif n'obtient ni le comportement clavier natif, ni l'activation par VoiceOver/NVDA en mode formulaire, ni le style `:active` du navigateur. Ici, `custom.js` doit réimplémenter `Enter`/`Espace` (`custom.js:454-459`), et le bouton « retour en haut » dépend d'un script.

**Correctif recommandé.**

- Retour en haut : `<button type="button" class="scroll-up" aria-label="Retour en haut de la page">` (avec un `<svg>` interne). Aucun JS de clavier nécessaire.
- Vignettes de galerie : garder `<figure>` pour la sémantique et placer un `<button>` autour de l'image seule (un `<button>` ne peut pas contenir de `<figure>`) :

```html
<figure class="mlv-project">
  <button type="button" class="mlv-project__open" aria-label="Agrandir : Fabrication à l'unité">
    <img src="…" alt="Pièce métallique fabriquée sur mesure" width="1024" height="678" loading="lazy" decoding="async">
  </button>
  <figcaption><strong>Fabrication à l'unité</strong>…</figcaption>
</figure>
```

**Support / repli.** Aucun : le HTML natif est le repli.

---

### MW-07 — Résultats des calculateurs non annoncés, rendus par `innerHTML`

**Sévérité : moyenne** — Accessibilité / robustesse

**Constat.** Les 7 outils calculent leurs résultats dans des `<div hidden>` (`outil-calculateur-poids-metal.html:68`, `outil-convertisseur-pouces-mm.html:58`, …) remplis via `innerHTML` (`tools.js:79, 89, 100, 133, 182, 248-317`). Aucun conteneur n'a `aria-live`, `role="status"` ni `<output>` : un utilisateur de lecteur d'écran qui soumet le formulaire n'entend **rien** changer, alors que le résultat est l'unique objectif de la page.

Côté robustesse, `innerHTML` est alimenté ici uniquement par des nombres et des libellés internes — le risque XSS est faible — mais le motif empêche toute évolution (données serveur, saisie libre).

**Correctif recommandé.**

```html
<form id="tool-weight" class="mlv-tool__form" novalidate>
  …
  <output id="weight-result" class="mlv-tool__result" for="weight-shape weight-material weight-qty"
          aria-live="polite"></output>
</form>
```

```js
// Après calcul : annonce le résultat, sans re-parser du HTML
result.textContent = `Poids unitaire : ${round(unit, 2)} kg — total : ${round(total, 2)} kg`;
result.hidden = false;
```

Pour les résultats structurés (KPI multiples), garder `innerHTML` mais construire le DOM avec `document.createElement`/`textContent`, ou utiliser un template `<template>` cloné.

**Support / repli.** `aria-live` et `<output>` sont universels. Attention : `aria-live` sur un élément `hidden` ne fonctionne pas ; révéler d'abord, remplir ensuite (ou utiliser `hidden` + `hidden=false` avant l'écriture).

---

### MW-08 — Formulaires : validation désactivée sans retour d'erreur, styles inline, champ obligatoire non programmatique

**Sévérité : moyenne** — Formulaires / accessibilité

**Constat.**

- Les formulaires d'outils sont en `novalidate` (`outil-calculateur-poids-metal.html:51`) et les champs n'ont ni `minlength`/`pattern` utiles ni message d'erreur associé par `aria-describedby`. `demande-*.html:52` : même chose.
- `contact.html:269-286` : chaque `input`/`select`/`textarea` porte un `style="background-color:white; color:black;"` en ligne — non seulement c'est de la présentation dans le HTML, mais cela empêche toute évolution de thème et toute CSP stricte.
- Le caractère obligatoire est signalé par un astérisque `aria-hidden="true"` (`contact.html:268`), donc invisible pour un lecteur d'écran ; `required` compense partiellement, mais sans message explicite ni indication du nombre de champs.
- La case de consentement (`contact.html:287`) n'est pas dans un `<fieldset>`/`<legend>` et son lien vers la politique n'est pas relié par `aria-describedby`.
- Aucun style `:user-invalid` (ou `:invalid` maîtrisé) : l'utilisateur ne voit l'erreur qu'après soumission, via le message global.

**Correctif recommandé.**

```html
<div class="mlv-field">
  <label for="mlv-email">Courriel <span class="req" aria-hidden="true">*</span></label>
  <input id="mlv-email" name="email" type="email" required autocomplete="email"
         inputmode="email" aria-describedby="mlv-email-error">
  <p id="mlv-email-error" class="field-error" role="alert" hidden>Indiquez une adresse courriel valide.</p>
</div>
```

```css
.mlv-field input:user-invalid { border-color: var(--mlv-error); }
```

```js
// Validation native, messages personnalisés, sans perdre le focus
form.addEventListener('invalid', (e) => { /* afficher e.target via aria-describedby */ }, true);
```

Déplacer les styles d'`input` dans `deferred.css` (ou `foundation.css` pour le critique). Regrouper la case de consentement :

```html
<fieldset class="mlv-consent">
  <legend>Consentement</legend>
  <label><input type="checkbox" name="consentement" required> J'accepte…</label>
</fieldset>
```

**Support / repli.** `:user-invalid` est Baseline 2023 (Chrome 119, Firefox 88, Safari 16.5). Repli : `:invalid:not(:focus):not(:placeholder-shown)` ou validation JS, qui existe déjà. `reportValidity()` reste le filet de sécurité si le JS personnalisé échoue.

---

### MW-09 — Conversion « formulaire envoyé » comptée à la soumission, pas au succès

**Sévérité : moyenne** — Mesure / analytics

**Constat.** `custom.js:367-381` écoute `submit` et envoie `formulaire_envoye` **avant** que la requête `fetch` de `custom.js:384-436` n'ait abouti. Un envoi refusé (422, panne réseau, Formspree indisponible) est donc compté comme une conversion. Deux écouteurs `submit` distincts traitent le même formulaire, ce qui rend le flux difficile à suivre.

**Correctif recommandé.** Un seul écouteur, et l'événement analytics dans le `.then()` de succès (`custom.js:419-422`) :

```js
.then(() => {
  status.textContent = "Votre demande a bien été envoyée…";
  status.classList.add('is-success');
  form.reset();
  mlvTrack('formulaire_envoye', {
    form_id: form.classList.contains('mlv-contact__form') ? 'contact' : 'autre',
    service: form.querySelector('[name="service"]')?.value || ''
  });
})
```

Et supprimer l'écouteur `custom.js:367-381`.

**Support / repli.** Sans objet. Si `fetch` est absent (`custom.js:394`), la soumission native part vers Formspree : la conversion n'est alors pas mesurée — comportement acceptable, à documenter.

---

### MW-10 — Menu mobile construit par clonage `innerHTML`, sans `aria-current`, avec un `resize` non throttlé

**Sévérité : moyenne** — Navigation / accessibilité

**Constat.** `custom.js:36-185` :

- le bouton d'ouverture est un `<a href="#nav">` (`custom.js:67-72`) portant `aria-expanded` : sémantiquement, c'est un lien, pas un bouton ; il n'a pas d'`aria-controls` vers le panneau ;
- le menu est **cloné** via `innerHTML` (`custom.js:76`), ce qui duplique le balisage à chaque bascule mobile/desktop et casse tout état posé côté serveur (`aria-current`, futurs `data-*`) ;
- la page courante est signalée par une classe CSS `.mean-current` (`custom.js:117-122`) et **aucun `aria-current="page"`** n'existe dans le HTML statique (vérifié : 0 occurrence sur les 24 pages) ;
- `window.addEventListener("resize", mlvSyncMobileMenu)` (`custom.js:185`) reconstruit le menu à chaque événement, sans `passive` ni limitation de fréquence — coûteux quand la barre d'URL mobile se replie ;
- la `<nav>` clonée (`custom.js:74-75`) n'a pas d'`aria-label`, contrairement à l'originale (`index.html:172`).

**Correctif recommandé.**

1. Déclencher sur un vrai bouton :

```html
<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav-mobile">
  <span class="sr-only">Menu</span>
</button>
```

2. Ne pas cloner : masquer/afficher la navigation existante avec CSS (`@media (max-width: 991px)`), ou la placer dans un `<dialog>`/panneau `popover` si un tiroir est souhaité.
3. Réagir aux changements de media query, pas au `resize` :

```js
const mq = matchMedia('(max-width: 991px)');
mq.addEventListener('change', syncMenu);   // pas de debounce nécessaire, l'événement est rare
```

4. Marquer la page courante dans le HTML : `<a href="contact.html" aria-current="page">`.

**Support / repli.** `matchMedia` et `<dialog>`/`popover` sont Baseline. Le menu restant visible sans JS (navigation dans le flux, simplement repliée en colonne), aucune fonction critique ne dépend du script.

---

### MW-11 — `deferred.css` chargé via `media="print"` sans repli `<noscript>`

**Sévérité : moyenne** — Robustesse / rendu sans JS

**Constat.** `index.html:145` (idem sur les 23 autres pages) :

```html
<link rel="stylesheet" href="assets/css/deferred.css" media="print" onload="this.media='all'">
```

`critical.css` a bien son repli `<noscript>` (`index.html:143`) ; `deferred.css` n'en a aucun (vérifié sur les 24 pages). Ce fichier ne contient pas que des détails : galerie (`deferred.css:275`), FAQ (`:123`), colonne latérale (`:184`), **et la feuille Swiper entière** (`:477`). Sans JS, ces blocs s'affichent non stylés, voire cassés (carrousel non stylé, galerie déstructurée).

**Correctif recommandé.** Ajouter le repli, sur chaque page :

```html
<link rel="stylesheet" href="assets/css/deferred.css" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="assets/css/deferred.css"></noscript>
```

Mieux : déplacer le CSS de la galerie et le strict nécessaire dans `foundation.css`/`critical.css`, et ne différer que le vraiment accessoire.

**Support / repli.** Aucun. C'est précisément le repli.

---

### MW-12 — `critical.css` : 245 Ko nommés « critique », chargés sur toutes les pages

**Sévérité : moyenne** — Performance / dette

**Constat.** `assets/css/critical.css` pèse 245 Ko (46 Ko gzip) et contient l'intégralité de Bootstrap, le thème, MeanMenu, la lightbox et les surcharges. Il est chargé via `preload` + `onload` (`index.html:142`), donc non bloquant — c'est correct — mais l'appellation « critique » est trompeuse : le CSS réellement critique est `foundation.css` (6 Ko). Chaque page paie 46 Ko de CSS avant d'être complète, y compris `404.html`.

Autres symptômes de dette dans ce fichier : le bloc minifié de la ligne 28 contient des règles ensuite neutralisées (`.popup{background:rgba(255,255,255,.75)}` ligne 28, écrasé par `rgba(3,4,4,.94)` ligne 1061) ; des règles `.video-dialog` (`critical.css:1887-1926`) ne correspondent à aucun élément du HTML (0 occurrence de `video-dialog` dans les pages).

**Correctif recommandé.**

- Court terme : renommer (`theme.css`) pour arrêter de faire croire à du CSS critique, et purger les règles mortes (lightbox d'origine, `.video-dialog`).
- Moyen terme : extraire le CSS réellement au-dessus de la ligne de flottaison par page (ou par gabarit) et charger le reste en `deferred.css`.
- Ne plus embarquer Bootstrap en entier si moins de 20 % des composants sont utilisés.

**Support / repli.** `preload` + `onload` fonctionne partout ; conserver les `<noscript>` existants.

---

### MW-13 — Métadonnées obsolètes dans le `<head>`

**Sévérité : faible** — Hygiène HTML

**Constat.** Présentes sur l'ensemble du site (comptages sur 24 pages) :

| Motif | Pages | Ligne d'exemple | Recommandation |
|---|---:|---|---|
| `xmlns="http://www.w3.org/1999/xhtml"` | 24 | `index.html:3` | supprimer (inutile en HTML5) |
| `<meta http-equiv="X-UA-Compatible" content="IE=edge">` | 24 | `index.html:7` | supprimer (IE n'existe plus) |
| `<meta name="keywords">` | 11 | `index.html:110` | supprimer (ignoré depuis 2009) |
| `apple-mobile-web-app-capable` + `status-bar-style` + `title` | 12 | `index.html:118-120` | remplacer par le manifest ; garder `apple-mobile-web-app-title` seulement si nécessaire |
| `apple-touch-startup-image` | 12 | `index.html:123` | supprimer (non supporté de façon fiable) |

**Correctif recommandé.** Nettoyage mécanique. Ajouter à la place `<meta name="color-scheme" content="dark">` (cohérent avec `foundation.css:9`) et garder `<meta name="theme-color">` déjà présent.

**Support / repli.** Aucun risque.

---

### MW-14 — Manifest incomplet

**Sévérité : faible** — PWA

**Constat.** `manifest.webmanifest` :

- pas de `id` ni de `scope` → l'identité de l'application dépend de `start_url` ;
- `start_url: "/index.html"` (`manifest:5`) → préférer `"/"` pour éviter les doublons d'URL et les dépendances au nom de fichier ;
- aucune icône `"purpose": "maskable"` alors que les icônes 192/512 existent ;
- pas de `screenshots` ni de `shortcuts` (facultatif, mais utile pour une installation soignée).

**Correctif recommandé.**

```json
{
  "id": "/",
  "scope": "/",
  "start_url": "/",
  "icons": [
    { "src": "assets/img/icon/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "assets/img/icon/icon-512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "assets/img/icon/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```

**Support / repli.** Les navigateurs ignorent les clés inconnues. Prévoir une icône maskable avec 20 % de marge de sécurité.

---

### MW-15 — Survol souris sans équivalent clavier

**Sévérité : faible** — Interaction

**Constat.** `custom.js:26-34` applique un état visuel sur `mouseenter`/`mouseleave` uniquement (`features__area-two-item-hover`). Un utilisateur au clavier ou au tactile n'obtient jamais cet état, et l'information portée par l'effet est perdue.

**Correctif recommandé.** Remplacer par `:hover` **et** `:focus-within` en CSS, et supprimer le JS :

```css
.features__area-item:hover,
.features__area-item:focus-within { /* état visuel */ }
```

Si l'effet est purement décoratif, le supprimer est acceptable ; s'il signale un élément interactif, il doit aussi répondre au focus.

**Support / repli.** Universel.

---

### MW-16 — Petites incohérences de fondation

**Sévérité : faible** — CSS / accessibilité

**Constat.**

- `foundation.css:253` applique `outline: 2px solid var(--mlv-orange-on-dark)` à **tous** les `:focus-visible`, y compris dans l'en-tête blanc. `#ff7043` sur `#ffffff` = **2,74:1**, sous le seuil de 3:1 pour les composants d'interface. `critical.css:115-118` corrige le cas (`.header__area`, `.sub-menu` → `--mlv-orange-on-light`), mais seulement **après** le chargement de `critical.css` : pendant la fenêtre de premier rendu, le contour de focus de l'en-tête est sous le seuil.
- `foundation.css:34-37` : `scroll-behavior: smooth` sans garde `prefers-reduced-motion` — la garde existe (`critical.css:1716-1751`), mais arrive avec la feuille suivante. Le défilement doux n'est donc pas neutralisé pendant le premier rendu.
- `<html lang="fr">` (`index.html:3`) alors que le contenu et le manifest déclarent `fr-CA` (`manifest:9`). Utiliser `lang="fr-CA"` pour la prononciation et les règles de césure.

**Correctif recommandé.**

```css
/* foundation.css — surface claire, dès le premier octet */
.header__area :focus-visible { outline-color: var(--mlv-orange-on-light); }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
```

**Support / repli.** `:focus-visible` est Baseline 2022 ; `prefers-reduced-motion` est Baseline. Repli : le contour par défaut du navigateur si `:focus-visible` n'est pas reconnu.

---

### MW-17 — En-tête, navigation et pied de page dupliqués dans 24 fichiers

**Sévérité : faible** — Maintenabilité

**Constat.** Chaque page contient sa copie complète de l'en-tête (`index.html:160-195`), de la navigation (`index.html:172`) et du pied de page (`index.html:572-616`). Un changement de lien, d'`aria-current` ou de structure doit être répété 24 fois. C'est la cause probable des incohérences relevées (pages en `custom.js` vs `custom.min.js`, préchargements d'image divergents, méta obsolètes sur un sous-ensemble).

**Correctif recommandé.** Introduire un minimum de composition :

- soit un générateur statique léger (Eleventy/Astro) avec un `layout.html` et des partials ;
- soit un build maison (Node + `include`) qui injecte header/footer au déploiement.

À défaut, un script de vérification CI qui compare les blocs entre pages et échoue en cas de divergence.

**Support / repli.** Sans objet (outillage).

---

### MW-18 — Polices : Google Fonts différées + deux préchargements Font Awesome sur toutes les pages

**Sévérité : faible** — Performance / dépendance tierce

**Constat.**

- Google Fonts est chargé via `media="print"` + `onload` (`index.html:136`), avec `preconnect` et un `<noscript>` : le motif fonctionne, mais ajoute une dépendance tierce (vie privée, latence, RGPD/Loi 25 pour les visiteurs de l'UE) et un risque de FOUT/CLS.
- `assets/webfonts/fa-solid-900.woff2` et `fa-brands-400.woff2` sont préchargés **sur les 24 pages** (`index.html:133-134`), y compris `404.html` et les outils, qui n'utilisent qu'une poignée d'icônes — voire aucune. Le préchargement de deux fichiers de police concurrence le LCP.

**Correctif recommandé.**

- Auto-héberger Ubuntu et Barlow Condensed (`woff2`, `font-display: swap`) : supprime les deux `preconnect` et le `<noscript>` Google.
- Ne précharger que la police réellement utilisée au-dessus de la ligne de flottaison (une seule graisse), et supprimer le préchargement Font Awesome — ou remplacer les icônes par des SVG inline.
- Ajouter `size-adjust`/`ascent-override` sur la police de repli si le CLS est mesuré.

**Support / repli.** `@font-face` et `font-display: swap` sont universels ; sans `woff2`, la pile système prend le relais.

---

## 4. Points déjà conformes (à ne pas casser)

- **Mouvement réduit** : `critical.css:1716-1751` neutralise animations et transformations tout en conservant les changements d'état. C'est un traitement exemplaire.
- **Cibles tactiles** : `a, button, … { min-height: 44px; min-width: 44px }` (`critical.css:1599-1602`), plus les cas spécifiques du menu (`:1614-1624`).
- **Images** : `width`/`height` présents sur 100 % des `<img>`, `alt` présent sur 100 % des `<img>`, `srcset`/`sizes` sur les visuels principaux, `loading="lazy"` + `decoding="async"` sur les images secondaires (19 sur l'accueil).
- **Structure** : un seul `<h1>` par page, un `<nav>` avec `aria-label`, lien d'évitement `.skip-link` avec cible `#main-content` valide.
- **Identifiants** : aucun `id` dupliqué sur les 24 pages (vérifié).
- **Contrastes** : le couple orange/beige est correctement corrigé (`.services__area.mlv-services .subtitle.one` → `--mlv-orange-on-light`, `critical.css:1687`, ≈ 4,6:1) ; le focus de l'en-tête est corrigé dans `critical.css:115-118`.
- **Formulaires** : `autocomplete` (`name`, `email`, `tel`) et `inputmode` sont présents sur les champs de contact ; la zone de statut est un `role="status" aria-live="polite"` (`contact.html:289`).
- **Service worker** : HTML en network-first avec repli cache (`sw.js:51-60`), nettoyage des anciens caches à l'activation (`:36-43`), `skipWaiting`/`clients.claim`.
- **SEO technique** : canonical, OG/Twitter, JSON-LD, `sitemap.xml` (23 URL), `robots.txt`, métadonnées `description` toutes distinctes.

---

## 5. Plan d'action priorisé

### Lot 1 — rapide, fort impact (½ journée)

1. MW-01 : supprimer les préchargements inutiles, aligner le préchargement du hero. *(gains LCP immédiats, risque nul)*
2. MW-13 : purger le `<head>` (xmlns, X-UA-Compatible, keywords, apple-*). *(risque nul)*
3. MW-11 : ajouter le `<noscript>` de `deferred.css`. *(une ligne par page, scriptable)*
4. MW-09 : déplacer `formulaire_envoye` dans le chemin de succès ; supprimer le doublon. *(fiabilise la mesure)*

### Lot 2 — fiabilité et conformité (1–2 jours)

5. MW-02 : un seul build JS, nom versionné, toutes les pages alignées.
6. MW-03 : versionner les assets + stale-while-revalidate + `offline.html`.
7. MW-04 : Consent Mode v2, retrait d'`anonymize_ip`, validation juridique du modèle opt-out.
8. MW-14 : compléter le manifest.

### Lot 3 — accessibilité et sémantique (2–3 jours)

9. MW-05 : remplacer la lightbox maison par `<dialog>` + `showModal()`.
10. MW-06 : `<button>` natifs pour « retour en haut » et les vignettes.
11. MW-07 : `<output aria-live="polite">` sur les 7 calculateurs, passage à `textContent`.
12. MW-08 : validation avec `:user-invalid`, `aria-describedby`, `<fieldset>`, styles sortis du HTML.
13. MW-10 : bouton de menu natif, `aria-current="page"`, `matchMedia`, suppression du clonage.

### Lot 4 — dette (à planifier)

14. MW-12 : purge de `critical.css`, renommage, extraction du CSS réellement critique.
15. MW-16 : corriger les tokens de focus dans `foundation.css`, `lang="fr-CA"`.
16. MW-17 : composition des gabarits (SSG ou includes).
17. MW-18 : auto-hébergement des polices, réduction des préchargements.

---

## 6. Vérifications suggérées après correctifs

```bash
# Non-régression des motifs obsolètes
npx -y modern-web-guidance@latest legacy-scan . --json

# Poids et compression réels (serveur)
curl -sI https://mecaniquelucv.com/assets/css/critical.css | findstr /i "content-encoding content-length"

# Cohérence des blocs dupliqués
node -e "…comparer header/footer entre pages…"

# Après déploiement : Core Web Vitals terrain
# PageSpeed Insights / Search Console → onglet « Core Web Vitals »
```

Contrôles manuels :

- navigation complète au clavier (Tab/Shift+Tab), en particulier dans la lightbox et le menu mobile ;
- NVDA/VoiceOver : soumettre un calculateur, vérifier l'annonce du résultat ;
- désactiver JavaScript : vérifier que la galerie, la FAQ et le menu restent lisibles ;
- tester un déploiement CSS sans changer `CACHE` pour confirmer que MW-03 est bien corrigé.

---

## 7. Note de méthode

`legacy-scan` n'a signalé aucun motif obsolète : les constats ci-dessus proviennent de la lecture du code et du rapprochement avec les guides. Plusieurs points initialement suspectés se sont révélés **déjà corrigés** dans `critical.css` (contraste du libellé orange sur beige, garde `prefers-reduced-motion`, focus de l'en-tête) — d'où l'importance de vérifier la cascade complète avant de conclure.

---

*Audit réalisé avec l'aide de **Modern Web Guidance** (guides `dialog`, `forms`, `accessibility`, `performance`, `html`, `navbar`, `optimize-image-priority`, `optimize-preload-priority`, `color`, `motion`) ; `legacy-scan` : 0 constat sur 34 fichiers.*
