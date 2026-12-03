# Backlog — Outils interactifs (Mécanique Luc Vallerand)

Source : [`docs/strategie_outils_industriels_mecanique_luc_vallerand.md`](strategie_outils_industriels_mecanique_luc_vallerand.md)

## Légende

- **Priorité** : `P1` critique / quick win, `P2` important, `P3` opportun, `P4` à valider avant publication.
- **Effort** : `S` (≤ 1 j), `M` (1–3 j), `L` (3–7 j), `XL` (> 7 j) — estimations relatives.
- **Type** : `Socle`, `Convertisseur`, `Calculateur`, `Formulaire`, `Document`.
- **Statut** : `[ ]` à faire, `[~]` en cours, `[x]` fait.

## Definition of Done (toutes les pages outils)

- [ ] Page dédiée avec URL descriptive sous `/outils-industriels/` (ou structure équivalente).
- [ ] Contenu : titre, intro, outil, paramètres expliqués, méthode/formule, exemple, limites/hypothèses, FAQ pertinente, lien service, CTA.
- [ ] Résultat visible **sans formulaire obligatoire** ; CTA soumission après résultat.
- [ ] Avertissement clair : estimation indicative, à valider par MLV / non contractuel / pas un substitut à une inspection selon le cas.
- [ ] Mobile simple, accessible, unités et arrondis clairs.
- [ ] Événements GA4 (`tool_start`, `tool_calculate`, `tool_result`, `cta_quote_click`, `lead_submit`).
- [ ] Ajout au `sitemap.xml`, maillage interne, title/meta/canonical/OG ; indexation vérifiée dans GSC.

## Phase 0 — Socle et hub

| ID | Statut | P | E | Type | Livrable | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-000 | [x] | P1 | M | Socle | Template commun d’outil | Composants réutilisables : hero, formulaire, résultat, tableau hypothèses, FAQ, CTA, disclaimer, bloc « parler à un spécialiste ». Conforme aux patterns du site. | - |
| TL-001 | [ ] | P1 | S | Socle | Hub `Outils industriels` | Page index avec catégories Calculatrices / Convertisseurs / Préparer un projet ; cartes vers chaque outil ; liens depuis navigation/footer selon décision UX. | TL-000 |
| TL-002 | [~] | P1 | S | Socle | Instrumentation & SEO | Événements GA4, suivi conversion, ajout sitemap/robots/canonical, schéma FAQ/HowTo seulement si pertinent et valide. | TL-000 |
| TL-003 | [~] | P1 | S | Socle | Config données techniques | Tables configurables (densités matériaux, jauges par matériau/norme, taux/coûts internes, références). Source/révision documentée. | - |
| TL-004 | [~] | P1 | S | Socle | Formulaires & fichiers sécurisés | Validation, anti-spam, limite taille/type fichiers, consentement, conservation des données, message de confirmation. Réutilise Formspree/backend choisi. | TL-000 |

## Phase 1 — Quick wins SEO

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-010 | [x] | P1 | S | Convertisseur | Pouces / fractions / millimètres | Conversion décimale et fractionnaire ; arrondi configurable ; table de fractions courantes ; copier/réinitialiser. CTA vers découpe/fabrication. | TL-000, TL-002 |
| TL-011 | [x] | P1 | S | Convertisseur | Jauge de tôle / épaisseur | Conversion par matériau (acier, inox, aluminium min.) ; préciser système/table de référence ; avertir que la jauge varie selon matériau/norme. CTA découpe/fabrication. | TL-000, TL-003 |
| TL-012 | [x] | P2 | S | Convertisseur | Unités industrielles | Onglets/sections : PSI/bar/kPa, lb-pi/N·m, °F/°C, kg/lb, po³/cm³, pi/m, pi²/m². Unités claires, formules simples, CTA maintenance/fabrication. | TL-000, TL-002 |

## Phase 2 — Calculateurs à forte intention

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-020 | [ ] | P1 | M | Calculateur | Poids des matériaux | Formes : plaque/tôle, barre ronde, barre carrée/rect., tube rond, tube carré/rect., cornière optionnelle. Matériaux configurables. Résultat unitaire/total, kg/lb, hypothèses densité. CTA soumission/découpe. | TL-000, TL-003 |
| TL-021 | [ ] | P1 | L | Calculateur | Quantité et optimisation de coupe | Entrées : matière, pièce, quantité, trait de coupe, marge, orientation. Résultat : nb barres/plaques, pièces/matière, chute, perte %. Expliquer limite (pas un nesting pro). CTA découpe/fabrication. | TL-000, TL-003 |
| TL-040 | [ ] | P1 | M | Calculateur | Coût d’immobilisation d’une machine | Entrées : durée arrêt, coût horaire production, nb employés, coût main-d’œuvre, autres coûts. Résultat : coût total, détail, scénarios durée. Éviter double comptage ; avertissement estimatif. CTA réparation/maintenance. | TL-000, TL-003 |

## Phase 3 — Conversion de leads

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-030 | [ ] | P1 | M | Formulaire | Générateur de demande de fabrication | Champs : type projet, description, matériau, dimensions, quantité, procédés, échéancier, coordonnées, fichiers. « Je ne sais pas » permis. Préremplissage depuis autres outils. Confirmation + notification interne. | TL-000, TL-004 |
| TL-031 | [ ] | P2 | M | Formulaire | Générateur de demande de réparation | Description bris, équipement, photos, urgence, site/atelier, coordonnées. Message clair non-urgence/sécurité ; lien téléphone/texto. | TL-000, TL-004 |
| TL-032 | [ ] | P2 | M | Formulaire | Générateur de demande de maintenance | Équipement, contexte, fréquence/problème, disponibilité, site, fichiers. Route vers maintenance industrielle. | TL-000, TL-004 |
| TL-033 | [ ] | P1 | M | Calculateur | Estimateur rentabilité réparation vs remplacement | Comparaison coûts réparation/remplacement, installation, arrêt, durée de vie anticipée. Résultat comparatif + hypothèses. Ne pas conclure sur sécurité/réparabilité ; CTA inspection/soumission. | TL-000, TL-003, TL-040 |

## Phase 4 — Calculateurs fabrication/production

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-022 | [ ] | P2 | M | Calculateur | Quantité de matière | Calcul matière brute nécessaire par pièce/quantité/marges. Distinguer clairement de TL-021 (optimisation de coupe). Résultat quantités et hypothèses. | TL-000, TL-003 |
| TL-023 | [ ] | P2 | M | Calculateur | Poids d’une structure | Composer plusieurs éléments (profils, plaques, tubes, barres, composants). Total par élément et global. Export/résumé pour soumission. | TL-020 |
| TL-024 | [ ] | P2 | M | Calculateur | Rendement matière | Compare matière achetée vs intégrée. Résultat rendement %, perte estimée. Utile pour projets fabrication. | TL-000, TL-003 |
| TL-050 | [ ] | P2 | L | Calculateur | Coût de fabrication | Composantes : matière, préparation, machine, main-d’œuvre, soudage/assemblage, finition, installation/transport. Taux configurés MLV ; fourchette indicative, pas prix ferme. | TL-000, TL-003, TL-004 |
| TL-051 | [ ] | P2 | M | Calculateur | Temps de production | Quantité, temps cycle, préparation, machines, équipes, pauses. Résultat durée estimée et capacité/période. | TL-000, TL-003 |
| TL-052 | [ ] | P2 | M | Calculateur | Vitesse de coupe / usinage | Paramètres par matériau/épaisseur/procédé/outillage avec sources fiables. Résultat indicatif seulement ; avertissement validation machine/fabricant. | TL-000, TL-003 |
| TL-053 | [ ] | P2 | M | Calculateur | Capacité de production | Machines, heures, équipes, temps cycle, rendement, quantité demandée. Résultat capacité théorique/estimée jour/semaine/mois. | TL-000, TL-003 |
| TL-054 | [ ] | P2 | M | Calculateur | Temps de cycle | Séquence d’opérations, durées, quantités. Résultat temps total/unitaire ; hypothèses explicites. | TL-000 |
| TL-057 | [ ] | P2 | M | Calculateur | TRG / OEE | Entrées disponibilité, performance, qualité. Résultat TRG + détail facteurs. Explication courte de chaque facteur. CTA amélioration/maintenance. | TL-000 |

## Phase 5 — Outils avancés et documents

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-055 | [ ] | P2 | M | Calculateur | ROI d’une automatisation | Investissement, installation, économies main-d’œuvre, gains productivité, entretien, exploitation. Résultat économies annuelles, récupération, ROI. | TL-000, TL-003 |
| TL-056 | [ ] | P3 | M | Calculateur | Consommation énergétique | Puissance, durée utilisation, coût énergie. Résultat consommation/coût estimé. Hypothèses tarifaires. | TL-000 |
| TL-060 | [ ] | P3 | M | Calculateur | Consommation de soudure | Longueur/dimensions cordon, procédé, paramètres documentés. Résultat consommable estimé ; sources/références. | TL-000, TL-003 |
| TL-061 | [ ] | P3 | M | Calculateur | Temps de soudage | Longueur cordons, vitesse dépôt/exécution configurée. Résultat estimatif ; limites procédé/position. | TL-000, TL-003 |
| TL-070 | [ ] | P3 | M | Document | Générateur de fiche technique | Génère PDF/résumé structuré à partir de paramètres saisis. Mention « document préparatoire, non certifié ». | TL-000, TL-004 |
| TL-071 | [ ] | P3 | M | Document | Générateur de liste de matériaux (BOM) | Ajout lignes matériau/profil/dimension/qté. Export PDF/CSV ; transmissible à MLV. | TL-000, TL-004 |
| TL-072 | [ ] | P3 | M | Document | Comparateur de matériaux | Compare propriétés de base (densité, usage typique, corrosion, soudabilité générale) avec sources. Pas de conseil d’ingénierie définitif. | TL-000, TL-003 |
| TL-073 | [ ] | P3 | M | Document | Générateur de rapport de production | Entrées production/arrêts/rebuts ; sortie rapport PDF/résumé. Données utilisateur non publiques. | TL-000, TL-004 |

## Phase 6 — Outils sensibles (validation obligatoire)

| ID | Statut | P | E | Type | Outil | Portée / critères d’acceptation | Dépendances |
|---|---|---:|:---:|---|---|---|---|
| TL-080 | [ ] | P4 | XL | Calculateur | Capacité de levage | **Ne pas publier comme calculateur d’autorisation/dimensionnement sans validation professionnelle.** Option A : guide informatif + demande d’évaluation. Option B : outil validé par compétent, normes applicables, avertissements forts, revue légale/technique. | TL-000, validation externe |

## Ordre de lancement recommandé (MVP)

1. **TL-000 à TL-004** — socle, hub, analytics, config, formulaires.
2. **TL-010, TL-011, TL-020** — trafic SEO rapide + utilité concrète.
3. **TL-030** — conversion des visiteurs en demandes structurées.
4. **TL-040, TL-033** — valeur forte pour maintenance/réparation.
5. **TL-021** — optimisation coupe, plus complexe mais très pertinent.

## Notes de priorisation

- **Trafic fort, lead faible** : convertisseurs — garder CTA légers mais visibles.
- **Trafic moyen, lead très fort** : demandes de fabrication/réparation/maintenance, immobilisation, ROI — prioriser UX de conversion.
- **Risque technique/sécurité** : vitesse de coupe, soudure, levage, structures — sources, limites et validation avant publication.
