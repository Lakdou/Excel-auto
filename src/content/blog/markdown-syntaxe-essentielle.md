---
title: "Markdown : la syntaxe essentielle en 10 minutes"
description: "Titres, gras, listes, liens, images, code, tableaux : la syntaxe Markdown expliquée simplement, pour écrire un README, des notes ou un article de blog, avec les pièges à éviter."
pubDate: 2026-11-29T03:50:00Z
category: dev
kind: guide
icon: code
tags: ["Markdown", "Guide", "Outils"]
---

Le **Markdown** est un format de texte simple : on écrit du texte brut avec quelques symboles, et un logiciel le
transforme en page mise en forme. Il est partout : les fichiers `README` de GitHub, les notes de nombreuses
applications, les messages sur Discord ou Reddit… et tous les articles de ce blog. Une dizaine de règles suffisent
pour le maîtriser.

## Les titres

On crée un titre avec un ou plusieurs dièses `#` en début de ligne, suivis d'un espace :

```markdown
# Titre principal
## Sous-titre
### Sous-sous-titre
```

Un seul `#` donne le titre le plus important ; on descend jusqu'à six niveaux. N'oubliez pas l'**espace** après
les dièses : sans lui, beaucoup d'outils n'affichent pas de titre.

## Gras, italique et paragraphes

```markdown
Du texte en **gras**, en *italique*, et même en ***gras italique***.
Un mot ~~barré~~ (dans la plupart des outils modernes).
```

Pour créer un **nouveau paragraphe**, laissez une ligne vide. Un simple retour à la ligne, lui, est souvent ignoré :
les deux lignes s'affichent alors à la suite.

## Les listes

```markdown
- Une liste à puces
- Deuxième élément
  - Un sous-élément (indenté de deux espaces)

1. Une liste numérotée
2. Deuxième étape
```

Sur GitHub et dans de nombreux éditeurs, on peut aussi créer des **cases à cocher** :

```markdown
- [x] Tâche terminée
- [ ] Tâche à faire
```

## Liens et images

```markdown
[Texte du lien](https://www.example.com)
![Description de l'image](images/capture.png)
```

La seule différence entre un lien et une image est le point d'exclamation au début. Le texte entre crochets d'une
image sert de **description** pour les personnes qui ne la voient pas : soignez-le.

## Le code

Pour un mot ou une commande dans une phrase, entourez-le d'accents graves : `` `git status` ``.

Pour un bloc de code, utilisez trois accents graves avant et après, en précisant le langage pour activer la
coloration syntaxique :

````markdown
```python
print("Bonjour")
```
````

C'est exactement ce qui permet d'afficher les exemples de nos guides, comme ceux du
[tutoriel sur les expressions régulières](/blog/expressions-regulieres-pour-debuter/).

## Citations et séparateurs

```markdown
> Une citation commence par un chevron.

---
```

Trois tirets seuls sur une ligne dessinent une ligne de séparation.

## Les tableaux

```markdown
| Outil | Usage |
|---|---|
| Git | Versionner son code |
| Docker | Lancer une application |
```

Les barres verticales séparent les colonnes, et la ligne de tirets sépare l'en-tête du reste. Pas besoin d'aligner
parfaitement les colonnes : le rendu s'en charge.

## Les pièges à connaître

1. **Il existe plusieurs « saveurs »** : le Markdown de base ne connaît pas les tableaux ni les cases à cocher. Ce
   sont des extensions, comme celles de GitHub (*GitHub Flavored Markdown*), reprises par la plupart des outils.
   Vérifiez ce que votre outil prend en charge.
2. **Les caractères spéciaux** : pour afficher un astérisque ou un dièse tel quel, précédez-le d'une barre oblique
   inverse : `\*`.
3. **Les espaces comptent** : un espace manquant après `#` ou `-`, ou une ligne vide oubliée, et la mise en forme
   disparaît.

Pour tout le détail, la [documentation de GitHub sur la syntaxe Markdown](https://docs.github.com/fr/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
est une excellente référence.

## Ce que ça change pour vous

1. **Une dizaine de symboles** (`#`, `**`, `-`, `[]()`, trois accents graves) couvrent l'essentiel des besoins.
2. **Un format universel** : un fichier `.md` reste lisible dans n'importe quel éditeur de texte, aujourd'hui comme
   dans vingt ans.
3. **Idéal pour documenter ses projets** : un bon `README.md` accompagne chaque dépôt Git ; pour aller plus loin
   avec Git, voyez nos [10 commandes qui sauvent la mise](/blog/git-commandes-essentielles/).

*Informations à jour au 29 novembre 2026.*
