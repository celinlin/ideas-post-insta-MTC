# Money Talks Club : identité éditoriale Instagram

Système de templates Instagram pour Money Talks Club. Il comprend 10 familles de compositions, 4 carrousels complets, des Stories, une version anglaise, un brand book et des guides.

**Brand book en ligne** (privé, à partager depuis le menu Share) : https://claude.ai/artifact/85jjm1reyKQtRAf1MD4STm

![Aperçu du feed](exports/feed-18.png)

## Contenu du dépôt

| Dossier | Contenu |
|---|---|
| `brandbook/` | Le brand book : benchmark, moodboard, 3 directions artistiques et la recommandation, système, rubriques, templates, carrousels, feed, Stories, guide de rédaction, guide d'utilisation, contrôle qualité, sources. Ouvrir `brandbook/index.html`. |
| `studio/` | Le système éditable. `system.css` contient les tokens, la grille, la typo et les composants. `templates.js` contient les 34 templates commentés. `content-fr.js` et `content-en.js` contiennent tous les textes et les sources. `assets/` contient les photos sous licence libre (`credits.json`) et les logos de la charte. |
| `exports/fr`, `exports/en` | 82 PNG prêts à publier (1080 × 1350 et 1080 × 1920). |
| `exports/canva/` | 5 PDF à texte éditable à glisser dans Canva : familles A–J, carrousels, Stories, directions artistiques, édition anglaise. |

## Mettre les templates dans Canva

1. Glisser chaque PDF de `exports/canva/` sur la page d'accueil de Canva. Chaque page devient une page de design.
2. Remplacer Cormorant Garamond par **The Seasons**, qui sert de substitut dans les fichiers. Vérifier Yeseva One et Poppins.
3. Contrôler les calques : titres, photos et aplats doivent pouvoir se sélectionner séparément.
4. Enregistrer les pages utiles comme modèles. Ajouter les 7 couleurs de la charte au Brand Kit.

## Produire une publication avec le studio

```bash
cd studio
node render.js fr            # tous les visuels FR → ../exports/fr
node render.js fr E1,A2      # quelques visuels
node render.js en --pdf      # édition anglaise + PDF
```

Pour créer un nouveau post, copier une entrée de `content-fr.js`, puis changer son `id`, ses textes, sa photo et ses sources. Pour l'afficher avec la grille, ouvrir `studio/index.html?grid=1&id=A3`. Le rendu demande Node et Playwright.

## Règles à respecter

- Toute donnée est datée et sourcée sur le visuel.
- Tout photomontage est signalé.
- Tout contenu inventé porte « Exemple fictif » : c'est le cas des événements, des questions de dîner et du calcul illustratif.
- **À revérifier avant publication** :
  - le statut du redémarrage de Crane (Three Mile Island) ;
  - le dernier chiffre d'utilisateurs de ChatGPT ;
  - les tarifs d'OpenAI ;
  - les dates d'ouverture des restaurants Louis Vuitton et Dior.
- Les photos viennent de Wikimedia Commons (domaine public, CC0, CC BY, CC BY-SA). Le crédit est obligatoire pour CC BY et CC BY-SA, voir `studio/assets/photos/credits.json`.
- Le logo est celui de la charte, non modifié. Les déclinaisons crème et aubergine sont des recolorisations à valider.
