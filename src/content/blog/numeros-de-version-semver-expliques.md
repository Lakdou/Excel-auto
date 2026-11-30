---
title: "Numéros de version : comprendre SemVer et mettre à jour sans tout casser"
description: "1.4.2, ^1.2.3, ~=2.31 : ce que signifient les numéros de version, comment npm et pip interprètent les plages de versions, et la bonne méthode pour mettre à jour ses dépendances sans mauvaise surprise. Règles testées."
pubDate: 2026-11-30T12:50:00Z
category: dev
kind: guide
icon: branch
tags: ["Dev", "Dépendances", "Guide"]
---

Chaque bibliothèque que vous utilisez porte un numéro de version, comme `4.2.1`. Ces trois nombres ne sont pas
choisis au hasard : la plupart des projets suivent une convention appelée **versionnage sémantique**, ou **SemVer**. La
comprendre permet de savoir, d'un coup d'œil, si une mise à jour est sans risque ou si elle peut casser votre code.

## Les trois nombres : MAJEUR.MINEUR.CORRECTIF

Selon la [spécification SemVer](https://semver.org/lang/fr/), un numéro de version a la forme `MAJEUR.MINEUR.CORRECTIF` :

| Partie | Exemple | Quand l'augmenter |
|---|---|---|
| **MAJEUR** | `1.4.2` → `2.0.0` | Changement **incompatible** : du code existant peut ne plus fonctionner |
| **MINEUR** | `1.4.2` → `1.5.0` | Nouvelle fonctionnalité, **compatible** avec l'existant |
| **CORRECTIF** | `1.4.2` → `1.4.3` | Correction de bug ou de faille, **compatible** |

Deux cas particuliers :

- **Les versions `0.x`** signalent un projet encore en développement : selon la spécification, tout peut changer à tout
  moment, même entre deux versions mineures.
- **Les préversions** portent un suffixe, comme `2.0.0-beta.1` : elles ne sont pas destinées à la production.

Attention : SemVer est une **promesse** de l'auteur, pas une garantie. Une version mineure peut contenir un bug qui casse
votre code. D'où l'importance des tests, comme nous le verrons plus bas.

## Les plages de versions avec npm

Dans un fichier `package.json`, une dépendance est rarement fixée à une version exacte. Les symboles devant le numéro
indiquent quelles mises à jour sont acceptées :

| Écriture | Accepte | Refuse |
|---|---|---|
| `"1.2.3"` | Exactement 1.2.3 | Tout le reste |
| `"~1.2.3"` | Les correctifs : 1.2.9 | 1.3.0 |
| `"^1.2.3"` | Mineures et correctifs : 1.4.2 | 2.0.0 |
| `"^0.2.0"` | Les correctifs seulement : 0.2.9 | 0.3.1 |

Le chapeau `^` est le choix par défaut de npm. Notez le cas des versions `0.x` : par prudence, `^0.2.0` n'accepte que
les correctifs, puisque chaque version mineure peut y apporter des changements incompatibles. Nous avons vérifié chacun
de ces cas avec la bibliothèque `semver` utilisée par npm.

## Les plages de versions avec pip

En Python, dans un fichier `requirements.txt`, la syntaxe est différente :

| Écriture | Accepte | Refuse |
|---|---|---|
| `requests==2.31.0` | Exactement 2.31.0 | Tout le reste |
| `requests>=2.31,<3` | De 2.31 jusqu'à 3 exclu | 2.30, 3.0 |
| `paquet~=1.4.2` | Les correctifs : 1.4.9 | 1.5.0 |
| `paquet~=1.4` | Les mineures : 1.9.0 | 2.0.0 |

L'opérateur `~=` signifie « version compatible » : il autorise la mise à jour du dernier chiffre indiqué seulement.

## Voir ce qui peut être mis à jour

Avec npm, la commande `npm outdated` liste les dépendances en retard :

```text
Package        Current  Wanted  Latest
astro          7.4.11   7.4.11  7.4.13
playwright     1.63.0   1.63.0  1.65.1
```

- **Current** : la version installée.
- **Wanted** : la plus récente autorisée par la plage du `package.json`.
- **Latest** : la toute dernière version publiée.

En Python, `pip list --outdated` donne une liste comparable.

## La bonne méthode pour mettre à jour

1. **Appliquez rapidement les correctifs**, surtout ceux de sécurité : ce sont les plus sûrs et les plus urgents.
2. **Lisez les notes de version** (*changelog*) avant une mise à jour mineure, et surtout majeure : elles listent les
   changements incompatibles et la marche à suivre.
3. **Mettez à jour une dépendance à la fois** pour les versions majeures : en cas de problème, vous saurez d'où il vient.
4. **Lancez vos tests après chaque mise à jour**. Notre guide de [pytest](/blog/tests-automatises-python-pytest/)
   montre comment en écrire.
5. **Gardez un fichier de verrouillage** (`package-lock.json`) dans Git : il fige les versions exactes installées, pour
   que tout le monde travaille avec les mêmes. Notre guide sur les
   [paquets malveillants](/blog/paquets-malveillants-npm-pypi-se-proteger/) explique aussi son rôle pour la sécurité.

## Pour vos propres projets

Si vous publiez une bibliothèque, appliquez la même logique : augmentez le numéro **majeur** dès qu'un changement peut
casser le code de vos utilisateurs, et décrivez chaque version dans un fichier de notes de version. Vos utilisateurs
sauront ainsi à quoi s'attendre.

## Ce que ça change pour vous

1. **MAJEUR.MINEUR.CORRECTIF** : seul le premier nombre annonce des changements incompatibles.
2. **`^` et `~` avec npm, `~=` avec pip** : choisissez la plage selon le niveau de risque que vous acceptez.
3. **Correctifs vite, majeures avec prudence** : notes de version, une dépendance à la fois, et des tests.

*Informations à jour au 30 novembre 2026.*
