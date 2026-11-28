---
title: "Expressions régulières : le guide pour débuter (avec Python)"
description: "Trouver des dates, des numéros ou des adresses e-mail dans un texte, valider un format, remplacer en masse : les bases des expressions régulières, avec des exemples Python testés et les pièges à éviter."
pubDate: 2026-11-28T21:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Regex", "Guide"]
---

Retrouver toutes les dates d'un document, vérifier qu'une plaque d'immatriculation a le bon format, remplacer
« 28/11/2026 » par « 2026-11-28 » dans des centaines de lignes : c'est le travail des **expressions régulières**
(*regex*, en abrégé). Leur syntaxe paraît cryptique au premier abord, mais une poignée de symboles suffit pour
couvrir la plupart des besoins.

## Le principe : décrire un motif

Une expression régulière ne cherche pas un texte précis, mais un **motif**. Par exemple, `\d{2}/\d{2}/\d{4}`
signifie « deux chiffres, une barre oblique, deux chiffres, une barre oblique, quatre chiffres » : la forme d'une
date.

Les symboles essentiels :

| Symbole | Signification | Exemple |
|---|---|---|
| `\d` | Un chiffre | `\d\d` trouve « 42 » |
| `\w` | Une lettre, un chiffre ou `_` | `\w+` trouve un mot |
| `\s` | Un espace (ou tabulation, retour à la ligne) | |
| `.` | N'importe quel caractère | `a.c` trouve « abc », « a-c »… |
| `[abc]` | Un caractère parmi ceux de la liste | `[;,]` trouve un point-virgule ou une virgule |
| `+` | Une fois ou plus | `\d+` trouve « 7 » comme « 1042 » |
| `*` | Zéro fois ou plus | |
| `?` | Zéro ou une fois (facultatif) | `chats?` trouve « chat » et « chats » |
| `{n}` | Exactement n fois | `\d{4}` trouve une année |
| `^` et `$` | Début et fin du texte | |
| `\b` | Une limite de mot | `\bchat\b` ne trouve pas « chaton » |
| `( )` | Un groupe, pour extraire une partie | |

Pour chercher un symbole tel quel, comme un point, il faut l'**échapper** avec une barre oblique inverse : `\.`.

## Trouver toutes les occurrences

En Python, le module `re` est inclus d'office. `re.findall()` renvoie toutes les correspondances :

```python
import re

texte = "Commande 1042 livrée le 28/11/2026, commande 987 le 02/12/2026."

print(re.findall(r"\d{2}/\d{2}/\d{4}", texte))
# ['28/11/2026', '02/12/2026']
```

Notez le `r` devant les guillemets : il crée une **chaîne brute**, où les barres obliques inverses sont conservées
telles quelles. Prenez l'habitude de l'utiliser pour toutes vos expressions régulières.

## Extraire des morceaux avec les groupes

Les parenthèses délimitent des **groupes**, que l'on récupère ensuite séparément :

```python
m = re.search(r"(\d{2})/(\d{2})/(\d{4})", texte)
print(m.group(0), m.group(1), m.group(3))
# 28/11/2026 28 2026
```

`re.search()` renvoie la première correspondance : `group(0)` contient le texte entier trouvé, `group(1)` le
premier groupe, et ainsi de suite.

## Remplacer en masse

`re.sub()` remplace chaque correspondance, et peut réutiliser les groupes avec `\1`, `\2`… Pour convertir des
dates françaises au format international :

```python
print(re.sub(r"(\d{2})/(\d{2})/(\d{4})", r"\3-\2-\1", texte))
# Commande 1042 livrée le 2026-11-28, commande 987 le 2026-12-02.
```

Autre usage pratique, découper un texte sur plusieurs séparateurs à la fois :

```python
print(re.split(r"[;,]\s*", "pommes, poires;kiwis,  prunes"))
# ['pommes', 'poires', 'kiwis', 'prunes']
```

## Valider un format

Pour vérifier qu'un texte **entier** respecte un format, utilisez `re.fullmatch()`. Exemple avec le format des
plaques d'immatriculation françaises (deux lettres, trois chiffres, deux lettres) :

```python
motif = r"[A-Z]{2}-\d{3}-[A-Z]{2}"
print(bool(re.fullmatch(motif, "AB-123-CD")))  # True
print(bool(re.fullmatch(motif, "AB-12-CD")))   # False
```

Ajoutez `flags=re.IGNORECASE` pour ignorer la différence entre majuscules et minuscules.

## Les pièges à connaître

1. **Ne cherchez pas la regex parfaite** pour les formats complexes. Le motif `[\w.+-]+@[\w-]+\.[\w.]+` repère
   la plupart des adresses e-mail dans un texte, mais aucune expression simple ne valide toutes les adresses
   possibles. Pour une vraie vérification, envoyez un e-mail de confirmation.
2. **Les quantificateurs sont « gourmands »** : `.*` prend le plus de texte possible. Ajoutez `?` (`.*?`) pour
   qu'il en prenne le moins possible.
3. **Pensez aux limites de mot** : sans `\b`, chercher « chat » trouve aussi « chaton ».
4. **Testez sur de vrais exemples**, y compris ceux qui ne doivent **pas** correspondre.

La [documentation officielle du module re](https://docs.python.org/fr/3/library/re.html) détaille toute la
syntaxe. Et ces motifs fonctionnent aussi, à quelques variantes près, dans les éditeurs de code et de nombreux
outils en ligne de commande.

## Ce que ça change pour vous

1. **Une douzaine de symboles** (`\d`, `\w`, `+`, `{n}`, `[ ]`, `( )`…) couvrent la majorité des besoins.
2. **Quatre fonctions Python** suffisent : `findall`, `search`, `sub` et `fullmatch`, toujours avec des chaînes
   brutes `r"..."`.
3. **Idéal pour nettoyer des données** : combinez-les avec notre tutoriel pour
   [automatiser ses fichiers Excel avec Python](/blog/automatiser-excel-avec-python/) ou notre guide du
   [format JSON](/blog/json-explique-simplement/).

*Informations à jour au 28 novembre 2026.*
