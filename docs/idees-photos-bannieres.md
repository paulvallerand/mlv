# Idées de photos pour les bannières (haut de page)

**Date :** 2026-11-26
**Périmètre :** les 12 pages racines du site Mécanique Luc Vallerand.

## Constat

Aujourd'hui, `contact.html`, `notre-mission.html`, `404.html` et les 8 pages `services-*.html` partagent tous la **même bannière** : `assets/img/banner.webp`, appliquée via `.banner-bg-default` dans `assets/css/critical.css:2022`. Seule l'accueil a une photo dédiée (`images/welding-hero.webp`). Différencier les bannières est donc le gain visuel le plus immédiat.

---

## Brief commun pour toutes les bannières

- **Cadrage large** ~1920×640 (ratio 3:1), sujet à **droite**, **gauche sombre et dégagée** pour le titre (dégradé `#10282e` 85 % → 20 %).
- Même étalonnage sur les 12 pages : lumière naturelle d'atelier, contraste doux, une pointe d'orange (étincelles, acier chaud, gants) pour répondre à la couleur d'accent.
- **Vraies photos de l'atelier** de préférence : les fichiers `Gemini_Generated_Image_*` peuvent rester décoratifs, mais pas en bannière principale (confiance du visiteur).

---

## Idées page par page

| Page | Idée de photo en haut | Déjà disponible |
|---|---|---|
| `index.html` | Signature : le camion atelier sur un site client au crépuscule, avec une lueur de soudure derrière. Garde le split texte/photo actuel. | `images/welding-hero.webp` + `images/pickup2*.webp` (attention : l'`alt` actuel parle du véhicule alors que le fichier s'appelle *welding* — à harmoniser) |
| `contact.html` | Accueil humain : Luc au comptoir, carnet de soumission à la main, 3/4 regard vers la caméra. Fond calme, pas d'usure. | À shooter |
| `notre-mission.html` | Grand plan de l'atelier : porte de garage ouverte, lumière entrante, silhouettes au travail. Compétence plus que produit. | `assets/img/services.webp` en repli |
| `404.html` | Léger et malin : gros plan d'une plaque d'acier avec une pièce manquante / un ruban à mesurer. Pas de shooting dédié. | `images/découpe/decoupe.webp` recadré |
| `services-tous.html` | Vue d'ensemble des 7 métiers : plusieurs postes en action dans le même plan, ou flat-lay des pièces finies. | `assets/img/services.webp` à promouvoir en bannière |
| `services-decoupe.html` | Arc de coupe en action, étincelles orangées à droite, bord de tôle net en premier plan. | `images/découpe/20220325_065459.webp`, `images/découpe/decoupe.webp`, `assets/img/features-4.webp` |
| `services-fabrication.html` | Pièce sur mesure terminée tenue à la main, ou le before/after complet. Fierté du travail fini. | `images/fabrication/avant-apres-1-officiel.webp`, `images/fabrication/échelle.webp` |
| `services-installation.html` | Intervention sur site : ouvrier qui boulonne une structure chez un client, avec le bâtiment en contexte. | `images/installation/20211230_111009.webp`, `images/installation/avant-apres-1.webp` |
| `services-modification.html` | Gros plan de la modification : base de moteur ou broyeur avant/après, outil encore posé dessus. | `images/modification/base-moteur.webp`, `broyeur.webp`, `trailer.webp` |
| `services-reparation.html` | Mains qui réparent / remettent en service une pièce, gros plan sur la soudure de reprise. | `images/réparation/os.webp`, `os1.webp` |
| `services-soudage.html` | Le plus spectaculaire : arc de soudure et masque, étincelles à droite, fond sombre. | `images/welding-hero.webp`, `assets/img/features-*.webp` |
| `services-maintenance-industrielle.html` | Technicien avec tablette/checklist devant une machine en marche dans une usine. Aucun dossier dédié aujourd'hui. | À shooter |

---

## Priorité de tournage

1. **5 photos à prendre** : accueil (signature), contact (portrait), mission (atelier), maintenance (technicien en usine), et une vue d'ensemble pour `services-tous`.
2. **6 pages se contentent de réutiliser** leurs photos existantes (découpe, fabrication, installation, modification, réparation, soudage) — il suffit de recadrer en 3:1.
3. `404` réutilise une photo de découpe : ne pas gaspiller un shooting pour une page d'erreur.

---

## Technique pour l'intégration

- Exporter en **WebP**, ~150 Ko max, avec variantes `-744` et `-1024` pour `srcset` (comme `pickup2` / `welding-hero`).
- `loading="eager"` + `fetchpriority="high"` **uniquement sur la bannière visible** ; les autres en `lazy`.
- `alt` descriptif et spécifique (« Découpe plasma d'une tôle en atelier »), pas « bannière ».
- Remplacer `.banner-bg-default` par une classe par page (`banner--decoupe`, `banner--soudage`, …) dans `assets/css/critical.css`, ou ajouter un `style="background-image:…"` ciblé.

---

## Prochaine étape possible

Préparer le câblage (classes + `srcset` + preload) pour les pages dont les photos existent déjà, dès que les fichiers recadrés sont dans `images/`.
