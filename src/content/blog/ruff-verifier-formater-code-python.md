---
title: "Ruff : vérifier et formater son code Python automatiquement"
description: "Imports inutiles, variables oubliées, mise en forme incohérente : Ruff repère et corrige ces défauts en une commande. Installation, vérification, correction automatique, formatage et configuration, avec des exemples testés."
pubDate: 2026-12-01T08:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Qualité", "Guide"]
---

Un import qui ne sert plus, une variable jamais utilisée, des espaces placés au hasard : ces petits défauts n'empêchent
pas toujours le code de fonctionner, mais ils le rendent plus difficile à lire et cachent parfois de vrais bugs. Les
outils de **vérification** (*linters*) et de **formatage** les repèrent automatiquement. En Python, **Ruff** s'est
imposé comme une référence : il est très rapide et réunit les deux fonctions dans un seul outil. Voici comment
l'utiliser.

## Installer Ruff

Dans votre projet, de préférence au sein d'un [environnement virtuel](/blog/environnements-virtuels-python/) :

```bash
pip install ruff
ruff --version
```

## Un exemple de code à améliorer

Prenons ce fichier `exemple.py`, qui fonctionne mais qui est loin d'être propre :

```python
import os, sys
import json

def moyenne(valeurs):
    total=0
    for v in valeurs :
        total+=v
    return total/len(valeurs)

x = moyenne([1,2,3])
print( "Moyenne :",x )
```

## Vérifier : ruff check

```bash
ruff check exemple.py
```

Ruff signale chaque problème avec un code, le fichier, la ligne et une explication. Ici, il repère notamment les trois
imports inutilisés :

```text
F401 [*] `os` imported but unused
F401 [*] `sys` imported but unused
F401 [*] `json` imported but unused
```

Chaque code correspond à une règle : `F401` signifie « import inutilisé ». Le symbole `[*]` indique que Ruff sait
corriger le problème tout seul.

## Corriger automatiquement : --fix

```bash
ruff check --fix exemple.py
```

Ruff supprime les imports inutiles et indique combien de problèmes il a corrigés. Les corrections qui pourraient
changer le comportement du programme ne sont jamais appliquées sans votre accord : elles restent signalées pour que vous
les examiniez.

## Formater : ruff format

La vérification traque les erreurs ; le formatage, lui, harmonise la **présentation** du code : espaces, retours à la
ligne, guillemets.

```bash
ruff format exemple.py
```

Résultat, une fois les deux commandes passées :

```python
def moyenne(valeurs):
    total = 0
    for v in valeurs:
        total += v
    return total / len(valeurs)


x = moyenne([1, 2, 3])
print("Moyenne :", x)
```

Les espaces autour des opérateurs sont corrigés, les espaces superflus supprimés, et deux lignes vides séparent la
fonction du reste du code, selon les conventions de Python. Le gros avantage : plus aucun débat sur la mise en forme
dans une équipe, l'outil tranche pour tout le monde.

Pour traiter tout un projet d'un coup, remplacez le nom du fichier par un point : `ruff check .` et `ruff format .`.

## Configurer Ruff

Ruff se règle dans le fichier `pyproject.toml` à la racine du projet :

```toml
[tool.ruff]
line-length = 100

[tool.ruff.lint]
select = ["E", "F", "I"]
```

- **`line-length`** fixe la longueur maximale des lignes.
- **`select`** choisit les familles de règles : `E` pour les erreurs de style, `F` pour les erreurs logiques détectées
  par analyse du code (imports et variables inutilisés…), `I` pour le **tri des imports**.

Avec cette configuration, Ruff trie aussi les imports par ordre alphabétique et par catégorie. La documentation liste
des centaines de règles supplémentaires, à activer selon vos besoins.

## L'intégrer à son quotidien

1. **Dans l'éditeur** : l'extension Ruff pour VS Code et les intégrations des autres éditeurs affichent les problèmes
   en direct et peuvent formater le fichier à chaque enregistrement.
2. **Avant chaque commit** : lancez `ruff check .` et `ruff format .`, ou automatisez-le avec un hook Git.
3. **Dans l'intégration continue** : ajoutez une étape `ruff check .` à votre workflow, comme expliqué dans notre guide
   sur [GitHub Actions](/blog/github-actions-tests-automatiques/). La commande `ruff format --check .` signale les
   fichiers mal formatés sans les modifier, pratique pour bloquer une pull request non conforme.

Pour les projets JavaScript et web, des outils comme ESLint (vérification) et Prettier (formatage) jouent le même rôle.

La [documentation officielle de Ruff](https://docs.astral.sh/ruff/) détaille toutes les règles et options.

## Ce que ça change pour vous

1. **`ruff check`** repère les erreurs, **`--fix`** corrige automatiquement les plus simples.
2. **`ruff format`** harmonise la présentation du code, sans débat.
3. **Une configuration dans `pyproject.toml`** et un passage dans l'intégration continue garantissent un code propre
   pour toute l'équipe.

*Informations à jour au 1er décembre 2026.*
