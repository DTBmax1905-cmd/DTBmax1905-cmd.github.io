---
name: jeux-html
description: "Crée des jeux HTML interactifs en fichier unique déployable sur Netlify — objets cachés/enquête, course/archives, visite onboarding, quiz, jeu de cartes (mémo/trieur), narratif à choix multiples. Déclencher dès que l'utilisateur mentionne : jeu, jeu HTML, jeu interactif, mini-jeu, quiz jouable, jeu de cartes numérique, jeu d'investigation, jeu de piste, onboarding jouable, ou demande de créer quelque chose d'interactif et ludique. Toujours mobile-first, fichier HTML unique avec CSS et JS embarqués."
---

## Standards techniques — non négociables

- **Fichier unique** : tout dans un seul `.html` — CSS dans `<style>`, JS dans `<script>`
- **Librairies CDN** : autorisées si pertinentes (Howler.js pour son, Sortable.js pour drag, Animate.css, etc.) — toujours via `cdnjs.cloudflare.com`
- **Zéro build** : pas de npm, pas de bundler, pas de framework (React, Vue…) — vanilla JS ou librairie CDN seulement
- **Mobile-first** : jouable au doigt, zones cliquables ≥ 44px, pas de hover-only, viewport `<meta>` obligatoire
- **Pas de localStorage** : état du jeu en mémoire JS uniquement
- **Netlify-ready** : aucune dépendance serveur, aucun appel API externe non publique

---

## Étape 1 — Identifier contexte et esthétique

| Contexte | Esthétique à appliquer |
|---|---|
| Projet perso, DIY | Dark gold — violet prune + orange abricot + blanc |
| Thème libre précisé | Adapter selon le brief, demander palette si non fournie |

Référencer le skill `charte-graphique-dtbmax` pour les valeurs hex exactes.

### Variables CSS — dark gold (perso)

```css
:root {
  --bg:       #5A1743;
  --surface:  #3d0f2e;
  --accent:   #EE9249;
  --accent2:  #D76F30;
  --text:     #FFFFFF;
  --muted:    #c9a0b8;
  --canard:   #476973;
}
```

---

## Étape 2 — Structure par type de jeu

---

### 🔍 Objets cachés / Enquête

**Principe** : scène cliquable, liste d'objets à trouver, feedback visuel, timer optionnel.

**Structure HTML**
```
- En-tête : titre + liste des objets à trouver (avec cases à cocher)
- Zone scène : image ou div positionnée avec zones cliquables en absolu
- Feedback : message + animation sur clic (trouvé / raté)
- Écran final : score, objets trouvés, bouton rejouer
```

**Points clés JS**
- Zones cliquables = `<div class="zone" data-id="objet1">` positionnées en `%` (responsive)
- Clic sur zone → marquer trouvé + animation + mise à jour liste
- Timer : `setInterval` avec affichage décompte
- Fin = tous trouvés OU timer à zéro

**Patterns mobile** : zones min 44×44px ; eviter les zones trop proches

---

### ⏱️ Course / Récupération d'archives

**Principe** : progression par étapes sous contrainte de temps, obstacles ou questions entre les étapes.

**Structure HTML**
```
- Barre de progression (étapes visuelles)
- Timer global affiché en permanence
- Écran étape : texte + action (question, drag, clic)
- Feedback immédiat (correct / incorrect + pénalité temps)
- Écran final : temps restant, score, classement optionnel
```

**Points clés JS**
- État : `{ currentStep, timeLeft, score, penalties }`
- Timer : `setInterval(1000)` → décrémenter `timeLeft`
- Bonne réponse → étape suivante ; mauvaise → pénalité (-X secondes)
- Fin = toutes étapes passées OU timer à zéro

---

### 🗺️ Visite / Onboarding découverte

**Principe** : navigation linéaire (ou libre) entre lieux/écrans, contenus informatifs + interactions légères.

**Structure HTML**
```
- Carte ou plan cliquable (zones = lieux)
- Écran lieu : illustration + texte + 1 interaction (question, anecdote à révéler)
- Barre de progression (lieux visités / total)
- Écran final : récapitulatif des découvertes
```

**Points clés JS**
- État : `{ visited: Set(), current: null }`
- Navigation libre : chaque lieu cliquable sur la carte
- Navigation linéaire : bouton "Suivant" uniquement
- Valider si tous les lieux ont été visités avant d'afficher la fin

---

### 📝 Quiz interactif

**Principe** : questions à choix multiple, feedback immédiat, score final avec message selon niveau.

**Structure HTML**
```
- Indicateur de progression (Q3/10)
- Énoncé de la question
- Boutons réponses (4 max)
- Feedback : bonne/mauvaise + explication courte
- Écran final : score + message + bouton rejouer
```

**Points clés JS**
- Mélanger les questions et réponses : `array.sort(() => Math.random() - 0.5)`
- Désactiver les boutons après réponse
- Niveaux de résultat : ex. < 50% → "À revoir", 50-80% → "Bien", > 80% → "Maîtrisé !"
- Feedback toujours affiché même sur bonne réponse (renforce l'apprentissage)

---

### 🃏 Jeu de cartes (mémo / trieur)

**Principe mémo** : paires à retrouver par retournement, timer et compteur de coups.

**Principe trieur** : cartes à glisser dans les bonnes catégories (drag & drop).

**Structure mémo**
```
- Grille de cartes (4×4, 4×3 selon nombre)
- Chaque carte : face cachée + face visible (texte ou image)
- Compteur de coups + timer
- Animation retournement CSS (transform: rotateY)
- Fin = toutes paires trouvées
```

**Structure trieur**
```
- Zone de pioche (cartes à trier)
- Zones cibles (catégories) avec label
- Drag & drop : Sortable.js via CDN ou pointer events natifs
- Feedback visuel sur drop (correct = vert, incorrect = rouge + retour)
```

**Points clés JS mémo**
- État : `{ flipped: [], matched: Set(), moves: 0 }`
- Logique : 2 cartes retournées → comparer → garder ou retourner

---

### 📖 Narratif / Choix multiples

**Principe** : histoire à embranchements, chaque choix mène à une conséquence, fin(s) multiples.

**Structure HTML**
```
- Écran narratif : illustration + texte de scène
- 2 à 4 boutons de choix
- Transition (fondu ou slide) entre scènes
- Écran de fin : dénouement + score de décisions si pertinent
```

**Points clés JS**
- Données : objet `scenes` avec `{ text, image, choices: [{label, next}] }`
- État : `{ currentScene, history: [], score }`
- Toujours prévoir au moins 2 fins différentes
- Bouton "Recommencer" sur tous les écrans de fin

---

## UX — règles communes à tous les jeux

- **Écran d'accueil** : titre + règles courtes (max 3 lignes) + bouton "Jouer"
- **Toujours un bouton "Rejouer"** sur l'écran de fin
- **Feedback immédiat** sur chaque action — jamais de silence après un clic
- **Animations légères** : transitions CSS 200-300ms, pas d'effets lourds
- **Police** : Verdana
- **Contraste** : texte/fond toujours suffisant (WCAG AA)
- **Pas de scroll vertical** dans le jeu si possible — tout dans le viewport
- **État de jeu en mémoire** — jamais de localStorage

---

## Checklist Netlify avant livraison

- [ ] Fichier nommé `index.html` (ou nom explicite si plusieurs jeux)
- [ ] Aucune ressource locale référencée (images en base64 ou URL absolue)
- [ ] Toutes les librairies CDN chargées avec `integrity` si possible
- [ ] Testé sur mobile (viewport, touch events, tailles zones cliquables)
- [ ] Testé hors connexion si possible (pas d'appel API bloquant)
- [ ] Aucun `console.error` non géré
- [ ] Charte graphique correctement appliquée

---

## Workflow de production

1. Identifier type de jeu + thème → esthétique
2. Poser les variables CSS en début de fichier
3. Construire la structure HTML (écran d'accueil + écrans jeu + écran fin)
4. Implémenter la logique JS avec l'état minimal nécessaire
5. Ajouter animations et feedback
6. Passer la checklist Netlify
7. Livrer le fichier `.html` unique prêt à déposer
