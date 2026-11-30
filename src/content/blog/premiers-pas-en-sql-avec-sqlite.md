---
title: "Premiers pas en SQL avec SQLite et Python : créer, interroger, modifier"
description: "Créer une table, ajouter des données, les filtrer, les trier, les regrouper, puis les modifier : les bases du langage SQL avec SQLite, une base de données intégrée à Python, sans rien installer. Exemples testés."
pubDate: 2026-11-30T00:50:00Z
category: dev
kind: guide
icon: sheet
tags: ["SQL", "Python", "Guide"]
---

Le **SQL** est le langage utilisé par la plupart des bases de données pour stocker et retrouver des informations. Bonne
nouvelle pour débuter : Python intègre **SQLite**, une base de données complète qui tient dans un simple fichier. Pas de
serveur à installer, pas de configuration : le module `sqlite3` est livré avec Python. Construisons une petite base qui
recense nos jeux vidéo et nos heures de jeu.

## Créer la base et une table

Une base de données range les informations dans des **tables**, comme des feuilles de calcul : chaque ligne est un
enregistrement, chaque colonne un champ avec un type précis.

```python
import sqlite3

connexion = sqlite3.connect("jeux.db")
curseur = connexion.cursor()

curseur.execute("""
    CREATE TABLE IF NOT EXISTS jeux (
        id INTEGER PRIMARY KEY,
        titre TEXT NOT NULL,
        genre TEXT,
        heures INTEGER
    )
""")
```

- `sqlite3.connect("jeux.db")` ouvre le fichier, ou le crée s'il n'existe pas.
- `CREATE TABLE IF NOT EXISTS` crée la table seulement si elle n'existe pas encore.
- `id INTEGER PRIMARY KEY` donne à chaque ligne un identifiant unique, attribué automatiquement.
- `NOT NULL` interdit de laisser le titre vide.

## Ajouter des données

```python
jeux = [
    ("Hollow Knight", "Metroidvania", 45),
    ("Hades", "Rogue-lite", 60),
    ("Celeste", "Plateforme", 20),
    ("Dead Cells", "Rogue-lite", 35),
]
curseur.executemany(
    "INSERT INTO jeux (titre, genre, heures) VALUES (?, ?, ?)", jeux
)
connexion.commit()
```

Les **points d'interrogation** sont des emplacements que SQLite remplit avec vos valeurs. N'insérez jamais une valeur
directement dans le texte de la requête, par exemple avec une f-string : c'est la porte ouverte aux **injections SQL**,
une faille classique qui permet de détourner la requête. Enfin, `commit()` enregistre réellement les changements dans le
fichier.

## Interroger : SELECT, WHERE, ORDER BY

```python
for titre, heures in curseur.execute(
    "SELECT titre, heures FROM jeux WHERE heures >= ? ORDER BY heures DESC", (30,)
):
    print(f"{titre} : {heures} h")
```

Résultat :

```text
Hades : 60 h
Hollow Knight : 45 h
Dead Cells : 35 h
```

La requête se lit presque comme une phrase : **sélectionne** le titre et les heures, **depuis** la table jeux, **où** les
heures sont au moins 30, **triés** par heures en ordre décroissant (`DESC`).

## Regrouper et calculer : GROUP BY

```python
for genre, total in curseur.execute(
    "SELECT genre, SUM(heures) FROM jeux GROUP BY genre ORDER BY genre"
):
    print(f"{genre} : {total} h au total")
```

Résultat :

```text
Metroidvania : 45 h au total
Plateforme : 20 h au total
Rogue-lite : 95 h au total
```

`GROUP BY` rassemble les lignes qui partagent la même valeur, et `SUM` additionne. D'autres fonctions sont très utiles :
`COUNT` (compter), `AVG` (moyenne), `MIN` et `MAX`.

## Modifier et supprimer : UPDATE et DELETE

```python
curseur.execute("UPDATE jeux SET heures = ? WHERE titre = ?", (25, "Celeste"))
curseur.execute("DELETE FROM jeux WHERE titre = ?", ("Dead Cells",))
connexion.commit()
print(curseur.execute("SELECT COUNT(*) FROM jeux").fetchone()[0], "jeux restants")

connexion.close()
```

Résultat :

```text
3 jeux restants
```

**Attention au `WHERE`** : un `UPDATE` ou un `DELETE` sans condition s'applique à **toutes** les lignes de la table.
Écrivez toujours la condition en premier, et testez-la avec un `SELECT` avant de modifier quoi que ce soit.

Si vous relancez le script tel quel, les jeux sont ajoutés une seconde fois : supprimez le fichier `jeux.db` pour
repartir de zéro.

## Les commandes SQL à retenir

| Commande | Rôle |
|---|---|
| `CREATE TABLE` | Créer une table et ses colonnes |
| `INSERT INTO … VALUES` | Ajouter des lignes |
| `SELECT … FROM … WHERE` | Lire des données, avec un filtre |
| `ORDER BY … DESC` | Trier les résultats |
| `GROUP BY` + `SUM`, `COUNT`, `AVG` | Regrouper et calculer |
| `UPDATE … SET … WHERE` | Modifier des lignes |
| `DELETE FROM … WHERE` | Supprimer des lignes |

## Pour aller plus loin

- **Ouvrez votre base sans code** avec le logiciel gratuit DB Browser for SQLite, pratique pour explorer les données.
- **Le même SQL, ou presque**, fonctionne avec PostgreSQL et MySQL, utilisés par de nombreux sites et applications.
- **Exportez vos résultats** : ils se convertissent facilement en [JSON](/blog/json-explique-simplement/) ou en fichier
  Excel, comme dans notre guide pour [automatiser Excel avec Python](/blog/automatiser-excel-avec-python/).

La [documentation officielle du module sqlite3](https://docs.python.org/fr/3/library/sqlite3.html) détaille toutes les
possibilités.

## Ce que ça change pour vous

1. **SQLite est déjà dans Python** : une vraie base de données dans un simple fichier, sans rien installer.
2. **Sept commandes suffisent** pour créer, remplir, interroger et modifier vos données.
3. **Toujours des `?` pour les valeurs, et toujours un `WHERE`** pour modifier ou supprimer.

*Informations à jour au 30 novembre 2026.*
