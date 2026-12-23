---
name: carrousel-linkedin-dtbmax
description: "Produit un carrousel LinkedIn prêt à publier (PDF 1080×1350 à téléverser comme document, PNG par slide, planche de contrôle) à partir d'un sujet, d'un texte ou d'un document, dans ma charte personnelle ou une charte libre."
---

Produit un carrousel de 6 à 12 slides au format 1080×1350 (4:5). Le contenu (un fichier JSON) est séparé de la charte (un thème) : un même carrousel se rend dans n'importe quelle charte en changeant un paramètre.

## Fichiers du skill (version complète)

| Fichier | Rôle |
|---|---|
| `scripts/build_carousel.py` | Spec JSON + thème → HTML, PDF, PNG, planche, texte intégral, contrôles |
| `themes/*.json` | `perso-dtbmax`, `libre` (gabarit à copier) |
| `examples/modele-8-slides.json` | Trame de départ : accroche, constat, idée, méthode, chiffre, options, synthèse, appel |
| `references/blocs.md` | Catalogue des blocs et de la syntaxe de la spec |
| `references/redaction.md` | Règles de rédaction LinkedIn, structure narrative, anti-IA |
| `references/themes.md` | Créer ou adapter une charte (couleurs, polices, contraste) |
| `scripts/fetch_font.py` | Télécharge une police Google Fonts dans `assets/fonts` |

Cette page publique décrit la méthode ; les scripts et thèmes restent dans mon dossier de skills personnel.

## Workflow

### 1. Cadrer : une question à la fois, avec une réponse par défaut

Poser (AskUserQuestion, 4 questions au plus) ce qui n'est pas déjà dit :

1. **Professionnel ou personnel ?** Toujours demander, sauf si le sujet le dit sans ambiguïté.
2. **Charte** :
   - `perso-dtbmax` : par défaut pour les projets perso, création, formation perso.
   - `libre` : autre charte. Demander 3 à 6 couleurs (ou un logo, un PDF, un site à analyser) et une police.
3. **Matière** : texte, document ou idée. Nombre de slides : 8 à 10 par défaut.
4. **Signature** : nom du projet, nom de l'outil, logo (PNG/SVG), ou rien.

### 2. Écrire le contenu

Lire `references/redaction.md` avant de rédiger. Points non négociables :

- Une idée par slide, titre de 8 mots au plus, texte de 25 mots au plus.
- Règles anti-IA LinkedIn : pas de « Et si… », pas de « Pas… mais… », pas d'emoji en tête de sous-titre, pas de conclusion moralisatrice, pas de vocabulaire creux.
- Captures et exemples sur données fictives, sans nom de personne réelle.

### 3. Écrire la spec JSON

Partir de `examples/modele-8-slides.json`. Chaque slide : un fond (`surface`), une étiquette (`kicker`), un `title` en lignes, une `intro`, une liste de `blocks`. Syntaxe complète dans `references/blocs.md`. Les fonds s'écrivent avec des noms de couleur français (`bleu`, `corail`, `jaune`, `turquoise`, `nuit`, `blanc`) qui se traduisent dans chaque charte (bleu = prune en perso).

### 4. Construire

```bash
python <dossier-du-skill>/scripts/build_carousel.py carrousel.json --out sortie
```

Sortie : `<nom>.pdf` (à téléverser sur LinkedIn via « Ajouter un document »), `png/<nom>-NN.png`, `<nom>-planche.png`, `<nom>.html`, `<nom>-texte.md` (texte de toutes les slides : légende du post, accessibilité).

Dépendances : `playwright` (Python) et Chrome ou Chromium (variable `CHROME_PATH` si besoin), `pypdf`, `pillow`. Si absent : `pip install playwright pypdf pillow --break-system-packages`.

### 5. Contrôler (obligatoire avant de livrer)

1. Le script s'arrête avec le code 2 et une liste « À corriger » en cas de débordement, de bloc hors marges ou de titre sur un cercle décoratif. Corriger la spec et relancer.
2. Lire les lignes `ℹ` : une couleur demandée par le contenu mais illisible dans cette charte est remplacée automatiquement. Vérifier que le résultat convient.
3. Ouvrir `<nom>-planche.png` avec Read, puis 2 ou 3 slides en pleine taille (la couverture, une slide dense, la dernière). Chercher : texte coupé, bloc écrasé, ligne orpheline, texte trop petit.
4. Audit de contraste de la charte : sortie du script (`KO` = illisible, `FRAGILE` = grands titres seulement, `LIMITE` = gras ≥ 24 px). Aucun `KO` toléré.

### 6. Livrer

Envoyer avec SendUserFile : le PDF, la planche de contrôle, et les PNG si la personne publie image par image. Ajouter une ligne sur la charte utilisée. Proposer ensuite la légende du post (900 à 1 300 caractères, 3 à 5 hashtags). Ne jamais publier sans accord explicite.

## Vigilances

- **Logo** : le skill n'embarque aucun logo. Fournir le fichier officiel et le passer dans `meta.signature.logo`. Sans fichier, la signature est du texte.
- **Contraste** : le corail sur blanc fait 2,98:1. Il reste réservé aux grands titres et aux accents courts (3 à 6 mots).
- **Taille de texte** : rester à 24 px ou plus pour tout texte courant. Sur mobile la slide s'affiche en petit.
- **Police** : Bricolage Grotesque par défaut. Pour la remplacer, `scripts/fetch_font.py "Nom"` puis modifier le thème.
- **Captures d'écran** : toujours sur données fictives. Un bloc `image` sans `src` affiche un cadre à remplir.
- **Longueur** : au-delà de 10 slides, vérifier que chaque slide du milieu apporte quelque chose de nouveau.

## Adapter à une charte perso ou libre

Lire `references/themes.md`. En bref : copier `themes/libre.json`, remplacer les 6 couleurs de la palette et les polices, lancer `--audit-only` jusqu'à zéro `KO`, puis construire le carrousel dans ce thème avec `--theme chemin/mon-theme.json`.
