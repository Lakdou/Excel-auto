---
title: "Lire et écrire des fichiers CSV en Python, sans casser les accents ni les colonnes"
description: "Le CSV est partout : exports Excel, relevés bancaires, données ouvertes. Ce guide montre comment le lire et l'écrire en Python avec le module csv puis avec pandas, et comment éviter les pièges du point-virgule, des accents et de la virgule décimale."
pubDate: 2026-12-19T15:50:00Z
category: dev
kind: guide
icon: sheet
tags: ["Python", "CSV", "Données", "Guide"]
---

Le **CSV** (*Comma-Separated Values*) est le format d'échange de données le plus répandu : exports de tableurs,
relevés bancaires, fichiers de données publiques, sauvegardes d'applications. C'est un simple fichier texte où chaque
ligne est un enregistrement et chaque valeur est séparée par un délimiteur. Simple en apparence, mais plein de petits
pièges. Voici comment le manipuler proprement en Python. Tous les exemples ont été testés.

## Les pièges du CSV « à la française »

Avant d'écrire du code, trois particularités à connaître, surtout avec des fichiers venant d'un Excel français :

| Piège | Ce qui se passe | La parade |
|---|---|---|
| **Le délimiteur** | Excel en français utilise le **point-virgule**, car la virgule sert déjà de séparateur décimal | Préciser `delimiter=";"` |
| **Les accents** | Un fichier lu avec le mauvais encodage affiche « Ã© » au lieu de « é » | Préciser l'encodage (`utf-8`, `utf-8-sig` ou `cp1252`) |
| **La virgule décimale** | « 24,5 » n'est pas un nombre pour Python | Remplacer la virgule par un point avant conversion |

Le problème des accents est détaillé dans notre guide sur [l'encodage UTF-8](/blog/encodage-utf-8-caracteres-bizarres/).

## Écrire un CSV avec le module csv

Le module `csv` fait partie de la bibliothèque standard : rien à installer. `DictWriter` écrit des lignes à partir de
dictionnaires, ce qui rend le code lisible :

```python
import csv

ventes = [
    {"date": "2026-12-01", "produit": "Clavier", "quantite": 3, "prix": 49.9},
    {"date": "2026-12-02", "produit": "Souris; sans fil", "quantite": 5, "prix": 24.5},
    {"date": "2026-12-03", "produit": "Écran", "quantite": 1, "prix": 199.0},
]

with open("ventes.csv", "w", encoding="utf-8", newline="") as f:
    writer = csv.DictWriter(f, fieldnames=["date", "produit", "quantite", "prix"], delimiter=";")
    writer.writeheader()
    writer.writerows(ventes)
```

Deux détails importants :

- **`newline=""`** est recommandé par la [documentation officielle](https://docs.python.org/3/library/csv.html) :
  sans lui, on peut obtenir des lignes vides supplémentaires sous Windows.
- Le module **met automatiquement entre guillemets** les valeurs qui contiennent le délimiteur. La ligne de la souris
  devient `2026-12-02;"Souris; sans fil";5;24.5` : le point-virgule du nom ne crée pas de colonne en trop.

## Lire un CSV avec le module csv

`DictReader` lit chaque ligne comme un dictionnaire dont les clés sont les noms de colonnes :

```python
import csv

total = 0
with open("ventes.csv", encoding="utf-8", newline="") as f:
    for ligne in csv.DictReader(f, delimiter=";"):
        total += int(ligne["quantite"]) * float(ligne["prix"])

print(round(total, 2))  # 471.2
```

Attention : **toutes les valeurs lues sont des chaînes de caractères**. Il faut les convertir avec `int()` ou `float()`
avant de calculer. Pour un fichier français avec virgule décimale, convertissez ainsi :
`float(valeur.replace(",", "."))`.

Vous ne connaissez pas le délimiteur ? `csv.Sniffer().sniff()` peut le deviner à partir d'un extrait du fichier. C'est
pratique, mais pas infaillible : vérifiez le résultat sur vos fichiers.

## Aller plus loin avec pandas

Pour des analyses (totaux, filtres, regroupements), la bibliothèque **pandas** est plus confortable. Installez-la dans
un [environnement virtuel](/blog/environnements-virtuels-python/) avec `pip install pandas`, puis :

```python
import pandas as pd

df = pd.read_csv("ventes.csv", sep=";", encoding="utf-8")
df["total"] = df["quantite"] * df["prix"]
print(df["total"].sum())  # 471.2
```

pandas convertit automatiquement les colonnes numériques. Pour un fichier français avec virgule décimale, ajoutez
`decimal=","` à `read_csv()`.

Et pour produire un fichier qu'Excel ouvrira correctement en double-cliquant, avec les accents et la virgule décimale :

```python
df.to_csv("export.csv", sep=";", index=False, encoding="utf-8-sig", decimal=",")
```

L'encodage `utf-8-sig` ajoute une marque invisible au début du fichier (la BOM) qui signale à Excel qu'il s'agit
d'UTF-8. `index=False` évite d'ajouter une colonne de numéros de ligne.

## Quel outil choisir ?

- **Module `csv`** : pour des scripts simples, des fichiers très gros lus ligne par ligne, ou quand vous ne voulez
  aucune dépendance.
- **pandas** : pour analyser, filtrer, regrouper ou fusionner des données, et pour des fichiers de taille raisonnable
  qui tiennent en mémoire.
- **Un vrai fichier Excel** : si vous avez besoin de plusieurs onglets, de mise en forme ou de formules, le CSV ne
  suffit plus. Passez par un format `.xlsx`.

## Ce que ça change pour vous

1. **Précisez toujours le délimiteur et l'encodage** : c'est la cause de la grande majorité des CSV « illisibles ».
2. **Utilisez `newline=""`** avec le module `csv` et n'oubliez pas de convertir les valeurs lues en nombres.
3. **Pour Excel, exportez en `utf-8-sig` avec le point-virgule** : vos collègues ouvriront le fichier sans surprise.

*Informations à jour au 19 décembre 2026.*
