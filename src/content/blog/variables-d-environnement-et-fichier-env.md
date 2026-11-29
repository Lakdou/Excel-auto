---
title: "Variables d'environnement et fichier .env : garder ses secrets hors du code"
description: "Clés d'API, mots de passe, jetons : pourquoi ils n'ont rien à faire dans le code, comment utiliser les variables d'environnement sous Windows, macOS et Linux, et charger un fichier .env en Python."
pubDate: 2026-11-29T07:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Sécurité", "Guide"]
---

Une clé d'API écrite en dur dans un script, poussée sur GitHub par erreur : c'est l'une des fuites les plus
fréquentes, et l'une des plus faciles à éviter. La règle est simple : **les secrets ne vont jamais dans le code**. Ils
vont dans des **variables d'environnement**, éventuellement chargées depuis un fichier `.env` qui, lui, ne quitte
jamais votre machine. Voici comment faire.

## Le principe

Une variable d'environnement est une valeur nommée que le système fournit à chaque programme qu'il lance. Votre code
ne contient plus la clé elle-même, seulement son **nom** :

```python
import os

cle = os.environ.get("API_KEY")
```

Le même code fonctionne alors sur votre ordinateur, sur celui d'un collègue ou sur un serveur : chacun fournit sa
propre valeur, et aucune ne se retrouve dans l'historique Git. C'est exactement le genre de précaution qui aurait
limité les dégâts dans des fuites comme celle de [jetons GitHub chez SAP](/blog/sap-piratage-jetons-github/).

## Définir une variable dans le terminal

La syntaxe dépend du système. Pour la session en cours :

| Système | Commande |
|---|---|
| Linux et macOS | `export API_KEY=ma-cle` |
| Windows (PowerShell) | `$env:API_KEY = "ma-cle"` |
| Windows (invite de commandes) | `set API_KEY=ma-cle` |

Ces variables disparaissent à la fermeture du terminal. C'est pratique pour un test, mais fastidieux au quotidien :
d'où l'intérêt du fichier `.env`. Si le terminal vous est encore peu familier, notre guide des
[commandes de base du terminal](/blog/terminal-commandes-de-base/) vous met le pied à l'étrier.

## Le fichier .env

Un fichier `.env`, placé à la racine du projet, regroupe les variables sous la forme `NOM=valeur`, une par ligne :

```bash
API_KEY=ma-cle-secrete
DEBUG=true
```

En Python, la bibliothèque **python-dotenv** le lit en une ligne :

```bash
pip install python-dotenv
```

```python
import os
from dotenv import load_dotenv

load_dotenv()  # lit le fichier .env du dossier courant

cle = os.environ.get("API_KEY")
debug = os.getenv("DEBUG", "false") == "true"

if cle is None:
    raise SystemExit("Variable API_KEY manquante")
```

Trois détails utiles :

- `os.getenv("NOM", "défaut")` renvoie une **valeur par défaut** si la variable n'existe pas ;
- les valeurs sont toujours des **chaînes de caractères** : `"true"` n'est pas le booléen `True`, d'où la comparaison
  dans l'exemple ;
- par défaut, `load_dotenv()` **n'écrase pas** une variable déjà définie dans le système : une valeur définie dans le
  terminal l'emporte sur celle du fichier.

## La règle d'or : .env dans le .gitignore

Le fichier `.env` contient vos secrets : il ne doit **jamais** être versionné. Ajoutez cette ligne au fichier
`.gitignore` du projet, avant même votre premier commit :

```bash
.env
```

Pour que les autres sachent quelles variables définir, versionnez plutôt un fichier **`.env.example`**, avec les noms
mais des valeurs factices :

```bash
API_KEY=remplacez-moi
DEBUG=false
```

## Et si un secret a déjà fuité ?

Supprimer le fichier dans un nouveau commit ne suffit pas : le secret reste dans l'**historique Git**, et peut avoir
été copié entre-temps. La seule réponse fiable :

1. **Révoquez immédiatement** la clé ou le mot de passe auprès du service concerné, et générez-en un nouveau ;
2. remplacez-le dans votre `.env` ;
3. seulement ensuite, nettoyez éventuellement l'historique.

GitHub analyse d'ailleurs les dépôts à la recherche de secrets connus et peut bloquer un envoi qui en contient : une
protection utile, mais pas une raison de relâcher sa vigilance.

## En production

Sur un serveur ou une plateforme d'hébergement, on ne dépose généralement pas de fichier `.env` : les variables se
définissent dans l'interface de la plateforme, ou dans le **gestionnaire de secrets** de votre service d'intégration
continue (les « secrets » de GitHub Actions, par exemple). Le code, lui, ne change pas : il lit toujours
`os.environ`.

## Ce que ça change pour vous

1. **Aucun secret dans le code** : uniquement des noms de variables, lus avec `os.environ.get()`.
2. **Un fichier `.env` en local**, toujours listé dans le `.gitignore`, et un `.env.example` pour documenter.
3. **En cas de fuite, révoquez d'abord** : un secret publié doit être considéré comme compromis.

*Informations à jour au 29 novembre 2026.*
