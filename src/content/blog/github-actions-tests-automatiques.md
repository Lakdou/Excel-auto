---
title: "GitHub Actions : lancer ses tests automatiquement à chaque push"
description: "Créer son premier workflow GitHub Actions, comprendre jobs, steps et déclencheurs, tester sur plusieurs versions de Python, utiliser les secrets et sécuriser ses workflows. Exemple prêt à copier."
pubDate: 2026-11-30T20:50:00Z
category: dev
kind: guide
icon: branch
tags: ["GitHub", "CI", "Guide"]
---

Écrire des tests, c'est bien. Les lancer **automatiquement** à chaque envoi de code, c'est mieux : personne ne peut
oublier, et une erreur est repérée avant d'arriver en production. C'est le principe de l'**intégration continue** (CI).
Sur GitHub, l'outil intégré s'appelle **GitHub Actions**. Ce blog l'utilise d'ailleurs pour vérifier et publier chaque
article. Voici comment créer votre premier workflow.

## Le vocabulaire en 30 secondes

| Terme | Signification |
|---|---|
| **Workflow** | Un fichier YAML qui décrit une automatisation, rangé dans `.github/workflows/` |
| **Déclencheur** (`on`) | L'événement qui lance le workflow : un push, une pull request, un horaire… |
| **Job** | Un ensemble d'étapes exécutées sur une même machine virtuelle |
| **Step** | Une étape : une commande, ou une « action » toute faite |
| **Runner** | La machine qui exécute le job, fournie par GitHub (Linux, Windows ou macOS) |

## Un premier workflow pour un projet Python

Créez le fichier `.github/workflows/tests.yml` dans votre dépôt :

```yaml
name: Tests

on:
  push:
  pull_request:

jobs:
  tests:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        python-version: ["3.12", "3.13"]
    steps:
      - uses: actions/checkout@v4

      - uses: actions/setup-python@v5
        with:
          python-version: ${{ matrix.python-version }}

      - name: Installer les dépendances
        run: pip install -r requirements.txt

      - name: Lancer les tests
        run: python -m pytest
```

Ligne par ligne :

- **`on: push` et `pull_request`** : le workflow se lance à chaque envoi de code et à chaque pull request.
- **`runs-on: ubuntu-latest`** : le job tourne sur une machine Linux fournie par GitHub.
- **`matrix`** : le job est exécuté une fois par version de Python listée, en parallèle. Vous vérifiez ainsi que le code
  fonctionne sur plusieurs versions.
- **`actions/checkout`** récupère le code du dépôt ; **`actions/setup-python`** installe Python.
- **Les deux dernières étapes** installent les dépendances, puis lancent les tests écrits avec pytest, comme dans notre
  guide [Tests automatisés en Python](/blog/tests-automatises-python-pytest/).

Envoyez le fichier avec `git push` : le workflow démarre aussitôt.

## Lire le résultat

Ouvrez l'onglet **Actions** de votre dépôt sur GitHub. Chaque exécution apparaît avec une coche verte (réussite) ou une
croix rouge (échec). Cliquez sur une exécution, puis sur une étape, pour voir sa sortie complète, exactement comme dans
votre terminal. Sur une pull request, le résultat s'affiche directement en bas de la page : on sait avant de fusionner si
le code casse quelque chose.

## Les secrets : jamais en clair dans le fichier

Si vos tests ont besoin d'une clé d'API, ne l'écrivez jamais dans le workflow : il est visible par toute personne qui a
accès au dépôt. Enregistrez-la dans les paramètres du dépôt, rubrique **Secrets and variables**, puis **Actions**, et
utilisez-la ainsi :

```yaml
      - name: Lancer les tests
        run: python -m pytest
        env:
          API_KEY: ${{ secrets.API_KEY }}
```

GitHub masque automatiquement la valeur dans les journaux. Le principe est le même que celui des
[variables d'environnement](/blog/variables-d-environnement-et-fichier-env/) sur votre ordinateur.

## Sécuriser ses workflows

Les attaques visant la chaîne d'approvisionnement logicielle se multiplient, et les workflows sont une cible : ils ont
souvent accès à des secrets. Quelques règles simples :

1. **Utilisez des actions de confiance**, publiées par GitHub ou par des éditeurs reconnus.
2. **Fixez leur version**, au minimum avec une version majeure (`@v4`). Pour plus de sûreté, épinglez l'identifiant
   complet du commit de l'action, qui ne peut pas être modifié après coup.
3. **Limitez les permissions** du jeton fourni au workflow avec une section `permissions:`, par exemple
   `contents: read` si le workflow n'a besoin que de lire le code.
4. **Méfiez-vous des pull requests venant de forks** : par défaut, elles n'ont pas accès à vos secrets, et c'est
   très bien ainsi.

## Aller plus loin

Le même outil permet d'automatiser bien d'autres tâches : vérifier le style du code, construire et publier un site,
créer une version à chaque étiquette Git, ou lancer une tâche chaque nuit avec le déclencheur `schedule`. La
[documentation officielle de GitHub Actions](https://docs.github.com/fr/actions) détaille toutes les possibilités.

## Ce que ça change pour vous

1. **Un fichier YAML dans `.github/workflows/`** suffit pour lancer vos tests à chaque push.
2. **La matrice** teste plusieurs versions de Python en parallèle, sans effort supplémentaire.
3. **Secrets dans les paramètres, versions épinglées, permissions limitées** : les trois réflexes de sécurité.

*Informations à jour au 30 novembre 2026.*
