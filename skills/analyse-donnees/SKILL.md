---
name: analyse-donnees
description: "Analyse des fichiers de données (CSV, Excel/XLSX) — lecture complète, exploration, dataviz interactive, analyse narrative et synthèse selon le destinataire. Déclencher dès que l'utilisateur mentionne : analyser des données, lire un fichier CSV ou Excel, faire un graphique, créer un tableau de bord, visualiser des résultats, exploiter des chiffres, baromètre, enquête, fréquentation, indicateurs, ou upload un fichier de données. S'adapte à 4 types de données (enquêtes, activité, socio-économique, suivi projet) et 4 destinataires (direction, partenaires, grand public, usage interne). Produit des livrables HTML interactifs prêts à partager ou à intégrer."
---

## Étape 1 — Lire et explorer le fichier

### Formats acceptés
- **CSV** : lecture via Python `pandas` ou JS `Papa.parse` (artifact)
- **Excel (.xlsx, .xls)** : lecture via Python `pandas` + `openpyxl`, ou JS `SheetJS` (artifact)

### Lecture Python (bash_tool) — à utiliser pour fichiers complexes ou lourds
```python
import pandas as pd

# CSV
df = pd.read_csv('/mnt/user-data/uploads/fichier.csv', encoding='utf-8')
# Si erreur d'encodage : encoding='latin-1'

# Excel
df = pd.read_excel('/mnt/user-data/uploads/fichier.xlsx', sheet_name=0)

# Exploration systématique
print(df.shape)           # dimensions
print(df.dtypes)          # types de colonnes
print(df.head(10))        # aperçu
print(df.describe())      # statistiques descriptives
print(df.isnull().sum())  # valeurs manquantes
```

### Rapport d'exploration systématique
Avant toute analyse, produire :
- Nombre de lignes et colonnes
- Noms et types des colonnes
- Valeurs manquantes (% par colonne)
- Plage de valeurs pour les colonnes numériques clés
- Signalement des anomalies évidentes (doublons, valeurs aberrantes)

---

## Étape 2 — Identifier le type de données et le destinataire

| Type de données | Analyses prioritaires | Visualisations adaptées |
|---|---|---|
| **Enquêtes / satisfaction** | Distributions de réponses, taux, scores moyens, verbatims | Barres horizontales, jauges, nuage de mots |
| **Fréquentation / activité** | Évolutions temporelles, comparaisons sites/périodes, pics | Courbes, barres groupées, heatmap |
| **Socio-économique / territorial** | Comparaisons à une moyenne de référence, écarts, tendances | Barres comparatives, graphiques en aires, cartes si pertinent |
| **Suivi de projet / indicateurs** | Taux d'avancement, atteinte des objectifs, alertes | Jauges, barres de progression, tableaux de bord |

| Destinataire | Longueur | Ce qui prime |
|---|---|---|
| **Direction / décideurs** | Synthèse 1 page + 3-5 chiffres clés | Décision ou action à retenir |
| **Partenaires** | Bilan structuré, 2-3 pages | Résultats communs, engagements partagés |
| **Grand public** | Infographie courte, visuelle | Clarté, accessibilité, 1 message par visuel |
| **Usage interne** | Exploration complète, dashboard interactif | Exhaustivité, filtres, possibilité de re-questionner |

---

## Étape 3 — Choisir le bon livrable

```
Destinataire direction + données peu nombreuses → Synthèse HTML (texte + 2-3 graphiques)
Destinataire partenaire → Rapport HTML structuré
Destinataire grand public → Infographie HTML autonome (fichier unique)
Usage interne + données riches → Dashboard HTML interactif (filtres, onglets)
Demande de graphique seul → Artifact Chart.js inline
```

---

## Étape 4 — Produire la dataviz

### Technologie selon le livrable

**Artifact HTML (interactif, dans la conversation)**
→ Chart.js via CDN — graphiques interactifs, tooltips, légendes
→ Idéal pour : exploration rapide, partage en conversation

**Fichier HTML unique (livrable à télécharger / déployer)**
→ Chart.js embarqué + données JSON inline — zéro dépendance externe après génération
→ Idéal pour : dashboard, rapport, infographie à partager ou déposer sur Netlify

**Python + matplotlib/seaborn (image statique)**
→ Pour : exports PNG/SVG à intégrer dans Word, PowerPoint, PDF

### Types de graphiques — guide de choix

| Question | Graphique |
|---|---|
| Comparer des catégories | Barres verticales ou horizontales |
| Montrer une évolution dans le temps | Courbe (line chart) |
| Montrer des proportions | Donut ou barres empilées (éviter le camembert si > 4 parts) |
| Comparer plusieurs séries sur une période | Barres groupées |
| Mesurer l'atteinte d'un objectif | Jauge ou barre de progression |
| Montrer la distribution d'une variable | Histogramme ou boîte à moustaches |
| Croiser deux variables | Scatter plot |
| Afficher un tableau de bord synthétique | KPI cards + graphiques combinés |

### Règles dataviz

- **1 graphique = 1 message** — titre descriptif qui dit ce qu'on voit, pas juste le nom de la donnée
  - ❌ "Résultats satisfaction" → ✅ "100 % des participants se déclarent satisfaits"
- **Pas de 3D** — jamais : distorsion de perception
- **Légendes** : incluses dans le graphique, pas en dehors si possible
- **Accessibilité** : ne pas reposer uniquement sur la couleur pour distinguer les données (ajouter labels, patterns si nécessaire)
- **Données manquantes** : toujours signalées explicitement, jamais ignorées silencieusement

---

## Étape 5 — Rédiger l'analyse narrative

### Structure de l'analyse
```
CE QU'ON OBSERVE
[Fait principal — le chiffre ou la tendance la plus significative]

CE QUE ÇA SIGNIFIE
[Interprétation — pourquoi c'est notable, dans quel contexte]

POINTS DE VIGILANCE
[Ce qui mérite attention, nuances, limites des données]

CE QU'ON EN RETIENT
[1-2 phrases — ce que le lecteur doit garder en tête]
```

### Règles d'écriture analytique
- Les chiffres avant les mots : commencer par le fait, pas par le contexte
- Formuler les tendances en langage clair : "8 participants sur 10" plutôt que "80,4 %"
- Distinguer fait observé / interprétation / recommandation — ne jamais mélanger
- Signaler les limites : taille de l'échantillon, période couverte, biais éventuels

---

## Cas types récurrents

### Évaluation de satisfaction (enquête à plusieurs dizaines/centaines de réponses)
Analyses prioritaires : taux de satisfaction global, distribution par item, actions planifiées les plus citées, verbatims marquants.
Livrable recommandé : dashboard HTML interactif avec Chart.js — onglets par thématique.

### Suivi de fréquentation d'un lieu ou service
Analyses prioritaires : évolution mensuelle, comparaison entre sites, services les plus sollicités, pics et creux d'activité.
Livrable recommandé : rapport HTML avec courbes temporelles + barres comparatives.

### Comparaison à une moyenne de référence (données publiques, INSEE ou autre)
Analyses prioritaires : positionnement vs moyenne de référence et entités comparables, évolutions sur plusieurs années.
Livrable recommandé : infographie comparative HTML ou synthèse décisionnelle.

### Tableau de bord de suivi de projet
Analyses prioritaires : taux d'avancement par action, alertes sur retards, indicateurs clés vs objectifs.
Livrable recommandé : dashboard HTML avec jauges et KPI cards, filtrable par catégorie.

---

## Checklist avant livraison

- [ ] Exploration complète réalisée (dimensions, types, manquants, anomalies)
- [ ] Type de données et destinataire identifiés → livrable adapté
- [ ] 1 message par graphique, titre descriptif
- [ ] Analyse narrative rédigée (fait / interprétation / vigilance / retenir)
- [ ] Limites des données signalées
- [ ] Livrable autonome et partageable (fichier HTML unique si export)
