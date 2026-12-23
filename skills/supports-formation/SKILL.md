---
name: supports-formation
description: "Crée tous types de supports pédagogiques — slides, fiches mémo/activités, guides formateur, modules e-learning asynchrones, quiz et grilles d'évaluation. Déclencher dès que l'utilisateur mentionne : formation, atelier, module, apprenant, formateur, séquence pédagogique, fiche activité, quiz, e-learning, diaporama, trame de cours, objectif pédagogique, ou demande à transformer un contenu en support. S'adapte à quatre publics et quatre approches (Feynman, pédagogie active, narrative, micro-learning). Produit des livrables HTML interactifs, des trames slide par slide, des plans rédigés et des fiches imprimables."
---

## Vue d'ensemble

Le public et le type de livrable sont précisés par l'utilisateur dans sa demande. Ne pas les deviner — si l'un des deux manque, poser une seule question courte avant de produire.

---

## Étape 1 — Identifier le livrable demandé

| Signal dans la demande | Type de livrable |
|---|---|
| "quiz", "QCM", "évaluation", "grille" | → Évaluation / quiz |
| "slide", "diaporama", "présentation", "Canva", "PowerPoint" | → Trame slides |
| "fiche", "mémo", "fiche activité", "imprimable" | → Fiche imprimable |
| "module", "e-learning", "asynchrone", "parcours" | → Module HTML interactif |
| "plan", "programme", "séquence", "guide formateur" | → Plan structuré + contenu rédigé |
| Input flou / idée brute | → Demander le type avant de produire |

---

## Étape 2 — Adapter au public cible

| Public | Ton | Complexité | Format |
|---|---|---|---|
| Professionnels / équipe interne | Professionnel, pair à pair | Intermédiaire à expert | Dense, structuré, références précises |
| Grand public | Chaleureux, accessible | Simple, concret | Visuels, exemples du quotidien, phrases courtes |
| Jeunes / scolaires | Direct, dynamique, sans condescendance | Simple + interactif | Activités, humour mesuré, rythme court |
| Décideurs | Synthétique, orienté impact | Haut niveau, chiffres clés | 1 page max, conclusion actionnable |

---

## Étape 3 — Choisir l'approche pédagogique

Sélectionner selon le contexte de la demande :

**Feynman** — quand l'objectif est de vérifier ou renforcer la compréhension.
Structure : expliquer simplement → identifier les flous → reformuler sans jargon → ancrer avec un exemple concret.
Idéal pour : concepts techniques ou abstraits.

**Pédagogie active** — quand les apprenants doivent faire pour apprendre.
Structure : situation-problème → action → débriefing → transfert.
Idéal pour : ateliers, formations pratiques, nouvelles compétences.

**Narrative** — quand il faut embarquer ou contextualiser.
Structure : personnage / contexte → problème → chemin → résolution.
Idéal pour : e-learning, jeunes publics, sensibilisation grand public.

**Micro-learning** — quand le temps est limité ou le contenu fragmentable.
Structure : 1 objectif → 1 contenu court → 1 activité → 1 mémo.
Idéal pour : formats courts, fiches mémo, modules asynchrones.

---

## Formats de sortie par type de livrable

---

### Trame slides (diaporama)

```
SLIDE 1 — Titre / accroche
Contenu : [texte de la slide]
Note formateur : [ce qu'on dit à l'oral, points d'attention]

SLIDE 2 — [Titre]
Contenu : [texte]
Note formateur : [...]

[...]

SLIDE N — Synthèse / clé à retenir
Contenu : [message unique, mémorable]
Note formateur : [comment conclure, question de lancement si suite]
```

Règles slides :
- Max 5 lignes par slide
- 1 idée = 1 slide
- Chaque slide a une note formateur
- La dernière slide = 1 seule phrase retenir

---

### Fiche imprimable (HTML ou Markdown)

Structure systématique :

```
[En-tête] Titre — Public — Durée estimée — Objectif

[Corps]
→ Ce qu'on va faire / apprendre
→ Étapes ou contenu structuré
→ À retenir (encadré)

[Pied] Source / auteur / date
```

- Rendu HTML : mise en page propre, imprimable
- Rendu Markdown : structure claire, hiérarchie visible, exportable

---

### Module HTML interactif (e-learning / activité)

Produire un artefact HTML autonome avec :
- Navigation entre écrans (pas de scroll unique)
- Progression visible (ex. "Étape 2/5")
- Au moins 1 activité interactive (quiz, glisser-déposer, choix, saisie libre)
- Écran de synthèse final avec les points clés

Structure minimale d'un module :
```
Écran 1 : Contexte / accroche
Écran 2-N : Contenu + 1 activité par écran
Écran final : Synthèse + "Ce que je retiens"
```

---

### Évaluation / quiz / grille

**Quiz** : produire en HTML interactif avec :
- Questions à choix multiple (QCM) ou vrai/faux
- Feedback immédiat après chaque réponse
- Score final + message selon niveau (ex. < 50% : "Revoir…", > 80% : "Maîtrisé !")

**Grille d'évaluation** : tableau Markdown ou HTML avec :
- Critères en lignes
- Niveaux en colonnes (ex. Débutant / En progression / Maîtrisé)
- Descripteurs courts et observables (pas de jugement)

---

### Plan structuré + contenu rédigé

```
OBJECTIF PÉDAGOGIQUE
À l'issue de cette séquence, [public] sera capable de [verbe d'action observable].

DURÉE ESTIMÉE : [X minutes / heures]

SÉQUENCE
1. [Phase] — [Durée] — [Activité / contenu]
2. [Phase] — [Durée] — [Activité / contenu]
[...]

CONTENU RÉDIGÉ
[Texte complet, prêt à utiliser ou adapter]

RESSOURCES COMPLÉMENTAIRES
[Liens, références, matériel nécessaire]
```

---

## Règles qualité communes

- **1 objectif pédagogique par livrable** — formulé en verbe d'action observable (identifier, réaliser, expliquer, choisir…)
- **Pas d'objectif vague** — "comprendre" seul est insuffisant
- **Granularité adaptée** — un module = 20-30 min max ; une fiche = 1 recto A4 max
- **Toujours une activité** — même dans une fiche mémo, prévoir 1 question de vérification ou 1 mise en pratique

---

## Vérification avant livraison

- [ ] Public cible identifié et ton adapté
- [ ] 1 objectif pédagogique clair en verbe d'action
- [ ] Approche pédagogique cohérente avec le contexte
- [ ] Format de sortie correspond au livrable demandé
- [ ] Au moins 1 activité ou question de vérification incluse
