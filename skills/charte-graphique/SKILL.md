---
name: charte-graphique-dtbmax
description: "Applique ma charte graphique personnelle (DTBmax) — palette, typographie, principes visuels. Pour tout visuel, mise en page, jeu, flyer, slide, poster, couleurs ou typographies dans un contexte personnel."
---

## Palette de couleurs

| Nom | Hex | Usage |
|---|---|---|
| Violet prune | `#5A1743` | Couleur principale, fond foncé, titres |
| Rouge bordeaux | `#921D2D` | Accent fort, alertes, mise en valeur |
| Orange abricot | `#EE9249` | Couleur vive, CTAs, éléments interactifs |
| Orange terre cuite | `#D76F30` | Variante chaude, hover, dégradé |
| Bleu canard / pétrole | `#476973` | Couleur de contraste froide, équilibre |
| Blanc | `#FFFFFF` | Fond, texte sur foncé |

## Typographie

- Police : **Verdana** (sans empattements)
- Taille corps : **14px**
- Interligne : **1.4**
- Alignement : **gauche** (pas de texte justifié)
- Blocs de texte courts — couper, aérer, structurer si le contenu est dense
- Contraste texte/fond suffisant (WCAG AA minimum)

## Principes visuels

- Ambiance chaude et profonde : le violet prune pose la base
- L'orange apporte de l'énergie sans agressivité
- Le bleu canard équilibre et refroidit la palette
- Fonds sombres bienvenus
- Dégradés entre couleurs de la palette : bienvenus
- Jeux et outils HTML perso : dark gold aesthetic → violet prune + orange abricot + blanc

## Règles communes

- Contenu d'abord : le visuel sert le message, pas l'inverse
- Hiérarchie claire : un titre, un sous-titre, un corps — lisible d'un coup d'œil
- Accessibilité : contraste suffisant entre texte et fond (ratio WCAG AA minimum)
- Économie visuelle : chaque élément graphique doit avoir une raison d'être

## Application en CSS

```css
:root {
  --prune:      #5A1743;
  --bordeaux:   #921D2D;
  --abricot:    #EE9249;
  --terrecuite: #D76F30;
  --canard:     #476973;
  --blanc:      #FFFFFF;
}
```

## Vérification avant livraison

- [ ] Les couleurs utilisées appartiennent à la palette définie
- [ ] La typographie est sans empattements
- [ ] Le contraste texte/fond est suffisant
