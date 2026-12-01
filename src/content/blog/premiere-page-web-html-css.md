---
title: "Créer sa première page web en HTML et CSS, pas à pas"
description: "Structure d'une page HTML, balises essentielles, mise en forme avec CSS, classes, survol et adaptation au mobile : construisez une vraie page de présentation en deux fichiers, sans rien installer. Exemple testé dans un navigateur."
pubDate: 2026-12-01T04:50:00Z
category: dev
kind: guide
icon: code
tags: ["HTML", "CSS", "Guide"]
---

Toutes les pages web reposent sur deux langages : le **HTML**, qui décrit le contenu et sa structure (titres,
paragraphes, liens), et le **CSS**, qui en définit l'apparence (couleurs, tailles, mise en page). Pas besoin
d'installer quoi que ce soit pour commencer : un éditeur de texte et un navigateur suffisent. Construisons ensemble une
petite page de présentation.

## Le fichier HTML

Créez un dossier, puis un fichier `index.html` contenant :

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ma première page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Bonjour, je m'appelle Alex</h1>
    <p>Étudiant et passionné de jeux vidéo.</p>
  </header>
  <main>
    <h2>Mes projets</h2>
    <ul>
      <li>Un script Python qui trie mes photos</li>
      <li>Un petit jeu en JavaScript</li>
    </ul>
    <a class="bouton" href="mailto:alex@exemple.fr">Me contacter</a>
  </main>
</body>
</html>
```

Ouvrez-le d'un double clic : votre navigateur l'affiche déjà, avec une mise en forme sommaire.

## Comprendre la structure

Le HTML est fait de **balises**, le plus souvent par paires : `<p>` ouvre un paragraphe, `</p>` le ferme.

| Élément | Rôle |
|---|---|
| `<!DOCTYPE html>` | Indique au navigateur qu'il s'agit d'une page HTML moderne |
| `<html lang="fr">` | Contient toute la page, et précise sa langue |
| `<head>` | Les informations sur la page, invisibles : encodage, titre de l'onglet, feuille de style |
| `<meta name="viewport">` | Indispensable pour un affichage correct sur mobile |
| `<body>` | Tout ce qui s'affiche |
| `<h1>`, `<h2>` | Les titres, du plus important au moins important |
| `<p>` | Un paragraphe |
| `<ul>` et `<li>` | Une liste à puces et ses éléments |
| `<a>` | Un lien, dont l'adresse se place dans l'attribut `href` |
| `<header>`, `<main>` | Des zones qui donnent du sens à la page : en-tête, contenu principal |

Choisir la bonne balise selon le **sens** du contenu, et pas selon son apparence, rend la page plus accessible aux
lecteurs d'écran et mieux comprise par les moteurs de recherche.

## Le fichier CSS

Dans le même dossier, créez `style.css` :

```css
body {
  font-family: system-ui, sans-serif;
  max-width: 40rem;
  margin: 0 auto;
  padding: 1rem;
  line-height: 1.6;
  color: #222;
}

h1 {
  color: #c00;
}

.bouton {
  display: inline-block;
  padding: 0.6rem 1.2rem;
  background: #c00;
  color: white;
  border-radius: 6px;
  text-decoration: none;
}

.bouton:hover {
  background: #900;
}

@media (max-width: 600px) {
  h1 {
    font-size: 1.5rem;
  }
}
```

Rechargez la page : le texte est centré dans une colonne lisible, le titre est rouge et le lien est devenu un bouton.

## Comprendre le CSS

Une règle CSS se compose d'un **sélecteur**, qui désigne les éléments concernés, et de **déclarations**
`propriété: valeur;` entre accolades.

- **`body`, `h1`** : sélectionnent toutes les balises de ce nom.
- **`.bouton`** : sélectionne les éléments qui portent la **classe** `bouton` (`class="bouton"` dans le HTML). Les
  classes permettent de styler précisément certains éléments.
- **`:hover`** : s'applique quand la souris survole l'élément.
- **`max-width` et `margin: 0 auto`** : limitent la largeur du texte et le centrent, pour un confort de lecture.
- **`@media (max-width: 600px)`** : des règles qui ne s'appliquent que sur les petits écrans. C'est la base du
  **responsive design**, l'adaptation au mobile.

Nous avons ouvert cette page dans un navigateur Chromium pour vérifier le résultat : titre rouge, bouton coloré et,
sur un écran étroit, un titre réduit à 24 pixels.

## Les outils de développement

Faites un clic droit sur un élément de la page, puis **Inspecter** : le navigateur affiche le HTML et le CSS appliqués.
Vous pouvez y modifier des valeurs en direct pour tester une couleur ou une marge, avant de reporter le changement
dans votre fichier. C'est l'outil indispensable pour comprendre et corriger une mise en page.

## Aller plus loin

- **Ajoutez des images** avec la balise `<img>`, en indiquant le fichier dans son attribut `src` et une description
  dans son attribut `alt`, indispensable pour l'accessibilité.
- **Apprenez la mise en page** avec Flexbox et Grid, deux outils CSS modernes pour aligner les éléments.
- **Versionnez votre site** avec Git, comme expliqué dans nos [commandes Git essentielles](/blog/git-commandes-essentielles/).
- **Écrivez vos textes en Markdown**, que de nombreux outils transforment automatiquement en HTML : voyez notre guide de
  la [syntaxe Markdown](/blog/markdown-syntaxe-essentielle/).

La documentation de référence, en français, se trouve sur [MDN Web Docs](https://developer.mozilla.org/fr/).

## Ce que ça change pour vous

1. **Deux fichiers suffisent** : `index.html` pour le contenu, `style.css` pour l'apparence.
2. **Des balises qui ont du sens** rendent la page accessible et bien référencée.
3. **Classes, `:hover` et `@media`** : les trois outils CSS pour une page soignée et adaptée au mobile.

*Informations à jour au 1er décembre 2026.*
