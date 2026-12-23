---
name: accessibilite-rgaa
description: "Rend une application web utilisable par des personnes handicapées, en s'appuyant sur le RGAA (le référentiel français d'accessibilité, équivalent des WCAG) — module texte agrandi / contraste renforcé / lecture vocale hors ligne, et déclaration honnête de l'état réel."
---

Rendre une application web utilisable par des personnes handicapées, et dire honnêtement où elle en est. Le RGAA (Référentiel Général d'Amélioration de l'Accessibilité) est le référentiel français d'accessibilité numérique, construit sur les mêmes bases que les WCAG internationales — 106 critères de test, répartis par thématique.

## La règle qui prime sur tout

La mention « conforme » ne se décrète pas. Sans un audit RGAA des 106 critères par une personne formée, l'application affiche **« Accessibilité : non conforme »**, même si les contrôles automatiques ne signalent rien. Ne jamais renseigner un taux, un audit, un référent ou un essai qui n'existent pas. « Non testé » s'écrit « non testé ».

Cette règle vaut pour n'importe quel projet, institutionnel ou personnel : une déclaration d'accessibilité n'a de valeur que si elle dit le vrai.

## Démarche

1. **Cadrer.** Qui utilise l'outil et sur quel matériel (poste, mobile, borne) ; y a-t-il un contact propre à l'outil. Sur une borne ou un écran tactile en libre accès, rendre les réglages visibles d'emblée : une personne qui a besoin de la lecture vocale ne doit pas avoir à la chercher.
2. **Mesurer avant.** Lancer un contrôle automatique sur une copie équipée du module, ou noter les défauts à la main : c'est la colonne « avant » de la page de test.
3. **Corriger à la source.** Le module n'arrange pas un bouton sans nom ou un champ sans étiquette. Corriger dans le code de l'application, par modifications ciblées, sans réécrire.
4. **Intégrer le module.** Un bandeau avec un bouton « Accessibilité » qui déplie : texte plus grand, contraste renforcé, lecture vocale hors ligne (100 % locale, sans service externe).
5. **Vérifier.** Contrôle automatique avec un parcours de tous les écrans ; captures d'écran regardées une à une (contraste, zoom 150 %, largeur 320 px) ; parcours au clavier seul ; fonctions de l'application rejouées avec le module actif.
6. **Remplir la page de test** avec les vrais résultats, puis reconstruire.
7. **Livrer** en disant ce qui n'a pas été essayé (au minimum : lecteur d'écran, essai par une personne concernée, voix réelle) et un essai rapide de cinq minutes que l'auteur peut faire lui-même.

Sur une application qui n'est pas un fichier HTML autonome (logiciel installé, mobile natif, outil tiers), le module ne s'intègre pas tel quel : s'appuyer sur les critères eux-mêmes et une déclaration écrite, et le dire.

## Contenu (version complète)

| Fichier | Rôle |
|---|---|
| `assets/module.js` et `.css` | Le bandeau et ses trois réglages (texte, contraste, lecture vocale) |
| `assets/config-exemple.json` | Modèle de configuration à adapter par application |
| `scripts/integrer.py` | Intègre le module dans un fichier HTML à partir d'une configuration |
| `scripts/controler.py` | Contrôle automatique des critères testables par script |
| `references/criteres/` | Les 106 critères RGAA, un fichier par thématique, avec leurs tests et méthodes |
| `references/glossaire.md` | Sens des termes du RGAA |
| `references/audit.md` | Essai rapide, audit complet, échantillon, calcul d'un taux |

Cette page publique décrit la méthode et la règle d'honnêteté ; le module JS/CSS et les scripts d'intégration restent dans mon dossier de skills personnel.

## Pour aller plus loin

Le RGAA est maintenu par la DINUM (direction interministérielle du numérique) et publié en licence libre : les 106 critères, leurs tests et le glossaire sont des extraits du référentiel officiel — à citer depuis le texte officiel, pas de mémoire, et à revérifier à chaque nouvelle version (le RGAA évolue par versions majeures).
