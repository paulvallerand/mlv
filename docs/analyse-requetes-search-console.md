# Analyse des requêtes Google Search Console — 24 décembre 2026

> Source : export des requêtes associées à `mecaniquelucv.com` (`requête | clics | impressions`).
> Suivi : [`backlog-seo-geo-mecanique-luc-vallerand.md`](backlog-seo-geo-mecanique-luc-vallerand.md) et [`backlog-seo-mecaniquelucv-strategie.md`](backlog-seo-mecaniquelucv-strategie.md).
> Règle : aucune donnée non confirmée n'est publiée sur le site (voir [`fiche-validation-entreprise.md`](fiche-validation-entreprise.md)).

## 1. Lecture des données

| Indicateur | Valeur |
|---|---:|
| Requêtes chiffrées | 30 (+ 1 ligne incomplète : « calcul poids matiere ») |
| Impressions | 263 |
| Clics | 1 (`luc` : 1 clic / 3 impressions) |
| CTR | 0,38 % — 29 requêtes à 0 clic |

| Famille | Requêtes | Impressions | Part |
|---|---:|---:|---:|
| Hors offre / hors territoire | 8 | 135 | 51 % |
| Cœur de l'offre (découpe, fabrication, sous-traitance) | 17 | 111 | 42 % |
| Marque / navigation | 3 | 14 | 5 % |
| Outils de calcul | 2 (+ 1 incomplète) | 3 | 1 % |

Le site obtient des impressions, donc il est indexé, mais le passage au clic est quasi nul. De plus, **la majorité des impressions proviennent de requêtes hors de l'offre confirmée** : Google associe encore l'entreprise à un service de réparation mécanique générale ou de chauffage plutôt qu'à un atelier de fabrication métallique.

## 2. Diagnostic du décalage

| Requête | Clics | Impressions | Lecture |
|---|---:|---:|---|
| `réparation radiateur beauce` | 0 | 95 | **36 % du volume total.** Intention « réparation de radiateur » (automobile ou chauffage), absente du site et non confirmée. À mettre en relation avec `garage ste claire` (1) et `mecanique luc gareau` (2). |
| `sous-traitant industriel beauce` | 0 | 19 | Cœur de l'offre, formulation absente des titles/meta avant mise à jour. |
| `découpe de pièces métalliques` | 0 | 12 | Cœur de l'offre. |
| `usinage chaudière-appalaches` | 0 | 11 | Usinage marqué `⛔ À CONFIRMER` dans la fiche de validation. |
| `mecaniquelucv.com` | 0 | 9 | Requête de marque sans clic : vérifier le résultat affiché (title, description, favicon). |
| `maintenance four industriel beauport` | 0 | 9 | Four industriel non confirmé ; Beauport fait partie de la région de Québec. |
| `fabrication de composants métalliques` | 0 | 9 | Cœur de l'offre. |
| `mécanique industrielle varennes`, `maintenance électrique beauharnois` | 0 | 8 + 8 | Varennes et Beauharnois sont en Montérégie (hors territoire validé) ; maintenance électrique non confirmée. |

Autres requêtes légitimes : `assemblage de pièces métalliques sur mesure` (8), `conception et fabrication métal` (8), `modification d'équipements industriels` (7), `atelier de fabrication métal` (7), `fabrication pièces métalliques québec` (7), `fabrication pièces métal sur mesure construction` (7), `coupe de métaux lévis` (6), `fabrication pièces électriques métalliques` (4), `service de découpe métallique` (3), `soudure inox beauce` (2), `équipement industriel beauce` (2), `fabrication pièces métalliques` (1), `fabrication de pièces métalliques` (1).

Requêtes d'outils : `poids metal` (2), `optimisation découpe matières` (1), `calcul poids matiere` (ligne sans chiffres).

Requêtes hors cible à ne pas poursuivre sans validation : `réparation radiateur beauce` (95), `usinage chaudière-appalaches` (11), `maintenance four industriel beauport` (9), `mécanique industrielle varennes` (8), `maintenance électrique beauharnois` (8), `coupe acier montréal` (2), `garage ste claire` (1), `découpe mécanique amos` (1).

> Limite de cet export : les colonnes « Position moyenne » et « Page » sont absentes. Un CTR de 0,38 % peut venir d'une position en 2e–3e page autant que d'un title peu attractif. Demander ces deux colonnes dans Search Console avant de conclure (`MES-03`).

## 3. Action 1 — Réaligner le positionnement (externe au site)

À traiter dans Google Business Profile et les annuaires, pas dans le code :

1. **Vérifier la fiche Google Business Profile** (`GBP-01`, `GBP-02`) : catégorie principale et catégories secondaires. Viser les catégories d'atelier métallique / soudure / fabrication / découpe correspondant aux sept services validés ; retirer toute catégorie de garage, mécanique automobile, chauffage ou réparation de radiateurs qui pourrait y figurer.
2. **Vérifier la description GBP et les services publiés** (`GBP-05`, `GBP-06`) : reprendre la formulation officielle « Beauce, Chaudière-Appalaches et région de Québec » et les sept services confirmés.
3. **Auditer les citations NAP** (`CIT-01`) : rechercher « Mécanique Luc Vallerand », « Mécanique Luc Gareau » et le numéro `418-313-4032` dans les annuaires (Pages Jaunes, Facebook, Waze, Apple Maps, Bing Places) ; corriger les descriptions ou catégories héritées qui associent l'entreprise à un garage ou à la réparation de radiateurs.
4. **Confirmer avec le propriétaire** les activités connexes avant tout contenu : réparation de radiateurs/chaudières/fours, usinage, maintenance électrique, pliage, pièces pour le bâtiment/construction et composants électriques métalliques. Tant qu'elles ne sont pas `✅ Confirmé`, ne pas les publier. Si la réparation de radiateurs industriels est réellement offerte, créer une page factuelle dédiée ; sinon, ne pas cibler cette requête. **Exclu définitivement (28 décembre 2026) : entretien et maintenance de portes automatiques ou commerciales.**

## 4. Actions 2 et 3 — Appliquées sur le site (24 décembre 2026)

### Titles, meta descriptions, OG et H1

| Page | Nouveau title | Complément |
|---|---|---|
| `services-tous.html` | Sous-traitance industrielle et fabrication métallique en Beauce \| Mécanique Luc Vallerand | Meta/H1/FAQ alignés sur « sous-traitant industriel » |
| `services-fabrication.html` | Fabrication et assemblage de composants métalliques en Beauce \| Mécanique Luc Vallerand | Meta/H1/JSON-LD `Service`/FAQ alignés sur composants, assemblage sur mesure, conception |
| `services-decoupe.html` | Découpe de pièces métalliques et coupe d'acier en Beauce \| Mécanique Luc Vallerand | Meta/H1/JSON-LD `Service`/FAQ alignés sur pièces métalliques et Lévis |
| `outil-calculateur-poids-metal.html` | Calculateur de poids des matières métalliques \| Mécanique Luc Vallerand | Meta/H1 alignés sur « calcul poids matière » / « poids metal » |
| `outil-calculateur-optimisation-coupe.html` | Calculateur d'optimisation de la découpe des matières \| Mécanique Luc Vallerand | Meta/H1 alignés sur « optimisation découpe matières » |
| `outils-industriels.html` | *(inchangé)* | Meta/OG enrichis des expressions « poids matière » et « optimisation de la découpe des matières » |

### Contenu et maillage interne

- `services-fabrication.html`, `services-decoupe.html` : paragraphe de territoire avec les municipalités validées (dont Lévis et Québec), FAQ visible + JSON-LD enrichis, liens vers les deux calculateurs dans le corps et la carte latérale.
- `services-tous.html` : FAQ « Agissez-vous comme sous-traitant industriel ? » (visible + JSON-LD), liens vers les deux calculateurs dans le corps et la carte latérale.
- Vocabulaire des requêtes `fabrication pièces métal bâtiment`, `fabrication pièces métal sur mesure construction` et `fabrication pièces électriques métalliques` **non publié** : secteurs d'usage à confirmer au préalable dans la fiche de validation.

## 5. Suivi

- Export mensuel Search Console avec les colonnes **Requête, Page, Clics, Impressions, CTR, Position moyenne** (`MES-03`).
- Comparer avant/après sur les 3 pages modifiées et les 2 outils : impressions, CTR et position sur les requêtes du cœur de l'offre.
- Vérifier que `réparation radiateur beauce` recule après correction de la fiche GBP et des citations ; si elle persiste, examiner les pages/URLs qui captent ces impressions dans Search Console.

## 6. Suivi sur 24 heures — 28 décembre 2026

> Source : export des requêtes associées à `mecaniquelucv.com` sur les **24 dernières heures** (`requête | clics | impressions`). Fenêtre très courte : les volumes ne sont pas comparables en valeur absolue avec l'export de la section 1 ; seule la **répartition** est significative.

| Indicateur | Valeur |
|---|---:|
| Requêtes | 18 |
| Impressions | 22 |
| Clics | 0 |
| CTR | 0 % |

À titre de repère, 22 impressions en 24 h représentent un rythme d'environ **660 impressions sur 30 jours** si la tendance se maintient — l'activité d'indexation est donc bien réelle, pas en baisse.

| Famille | Requêtes | Impressions | Part |
|---|---:|---:|---:|
| Cœur de l'offre — fabrication, assemblage, composants, sous-traitance | 9 | 9 | 41 % |
| Cœur de l'offre — modification, découpe | 3 | 3 | 14 % |
| Hors offre / à valider — radiateur, four, usinage | 3 | 7 | 32 % |
| Hors offre **confirmé exclu** — portes automatiques / commerciales | 2 | 2 | 9 % |
| Hors territoire — Varennes | 1 | 1 | 5 % |

### Évolution de la répartition (24 h vs export précédent)

| Requête | Export précédent | 24 h | Lecture |
|---|---:|---:|---|
| `réparation radiateur beauce` | 95 (36 % du total) | 4 (18 %) | Recul net de la part : le réalignement se confirme |
| `maintenance four industriel beauport` | 9 | 2 | Recul |
| `usinage chaudière-appalaches` | 11 | 1 | Recul |
| `mécanique industrielle varennes` | 8 | 1 | Recul |
| `sous-traitant industriel beauce` | 19 | 1 | Toujours présent dans le cœur de l'offre |
| `fabrication de composants métalliques` | 9 | 1 | Idem |
| `conception et fabrication métal` | 8 | 1 | Idem |
| `fabrication pièces métalliques québec` | 7 | 1 | Idem |
| `fabrication pièces métal sur mesure construction` | 7 | 1 | Idem |
| `coupe de métaux lévis` | 6 | 1 | Idem |
| `modification d'équipements industriels` | 7 | 1 | Idem |

**Nouvelles requêtes observées :** `fabrication piece metal sur mesure`, `fabrication d'équipements industriels sur mesure` (cœur confirmé) et `entretien préventif porte automatique beauce` + `maintenance de porte commerciale beauce` — un **cluster « portes » confirmé hors offre par le propriétaire le 28 décembre 2026** (voir [`fiche-validation-entreprise.md`](fiche-validation-entreprise.md), question 15). Aucun contenu ni catégorie GBP ne doit y être associé ; si ces impressions persistent, vérifier les catégories de la fiche GBP et les citations (`GBP-01`, `GBP-02`, `CIT-01`). Le bâtiment/construction et les composants électriques métalliques restent `⛔ À CONFIRMER` avant tout contenu.

### Interprétation du 0 clic

16 requêtes sur 18 n'ont qu'1 impression, une à 2 et une à 4. Sur une seule journée, l'absence de clic n'est pas un signal de title faible : elle est compatible avec une **position moyenne en 2e–3e page**. Les titles/H1 en place (`services-tous.html`, `services-fabrication.html`, `services-decoupe.html`, `services-modification.html`) reprennent déjà ces expressions. Le levier reste donc la position (preuves réelles, avis et publications Google Business Profile, citations NAP, liens locaux), pas une nouvelle réécriture des balises.

### Prochaine mesure

Demander un export **28 jours** avec les colonnes **Requête, Page, Clics, Impressions, CTR, Position moyenne** (`MES-03`) pour comparer avant/après le 24 décembre sur les pages modifiées, et vérifier que le cluster « portes » (activité exclue) recule après vérification de la fiche GBP et des citations.
