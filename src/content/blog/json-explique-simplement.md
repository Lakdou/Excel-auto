---
title: "JSON expliqué simplement : lire et écrire des données en Python"
description: "Le format JSON est partout : API, fichiers de configuration, sauvegardes de jeux. Sa syntaxe, ses pièges (virgules, guillemets, accents) et comment le lire et l'écrire en quelques lignes de Python."
pubDate: 2026-11-28T17:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "JSON", "Guide"]
---

Dès qu'on programme un peu, on croise le **JSON** : c'est le format que renvoient la plupart des API web, celui
de nombreux fichiers de configuration, et même de certaines sauvegardes de jeux. Sa force : il est lisible par un
humain et facile à traiter pour un programme. Voici comment il fonctionne, et comment l'utiliser en Python.

## À quoi ressemble du JSON ?

Un fichier JSON décrit des données sous forme de paires **clé : valeur**, imbriquées si besoin :

```json
{
  "jeu": "Octet Racing",
  "joueurs": [
    {"pseudo": "Lina", "niveau": 42, "en_ligne": true},
    {"pseudo": "Hugo", "niveau": 17, "en_ligne": false}
  ],
  "saison": null
}
```

Le format ne connaît que six types de valeurs :

| Type JSON | Exemple | Équivalent en Python |
|---|---|---|
| Objet | `{"cle": "valeur"}` | `dict` (dictionnaire) |
| Tableau | `[1, 2, 3]` | `list` (liste) |
| Chaîne | `"Lina"` | `str` |
| Nombre | `42` ou `3.14` | `int` ou `float` |
| Booléen | `true` ou `false` | `True` ou `False` |
| Vide | `null` | `None` |

Notez les différences avec Python : `true`, `false` et `null` s'écrivent **en minuscules**.

## Les pièges de syntaxe

Le JSON est strict. Trois erreurs reviennent sans cesse :

1. **Les guillemets simples sont interdits** : `{'pseudo': 'Lina'}` n'est pas du JSON valide. Clés et chaînes
   prennent toujours des guillemets doubles.
2. **Pas de virgule après le dernier élément** : `{"niveau": 42,}` provoque une erreur.
3. **Pas de commentaires** : le format standard n'accepte ni `//` ni `#`.

Pour vérifier un fichier, Python fournit un outil intégré, à lancer dans un [terminal](/blog/terminal-commandes-de-base/) :

```bash
python -m json.tool joueurs.json
```

Si le fichier est valide, il s'affiche joliment indenté. Sinon, un message indique la ligne et la colonne du
problème, par exemple : *Expecting property name enclosed in double quotes*.

## Lire un fichier JSON en Python

Le module `json` fait partie de Python : rien à installer.

```python
import json

with open("joueurs.json", encoding="utf-8") as f:
    donnees = json.load(f)

for joueur in donnees["joueurs"]:
    print(joueur["pseudo"], joueur["niveau"])
```

Résultat :

```text
Lina 42
Hugo 17
```

`json.load()` transforme le fichier en dictionnaires et listes Python ordinaires : vous les manipulez ensuite
comme n'importe quelle donnée.

## Écrire un fichier JSON

Ajoutons une joueuse, puis enregistrons le résultat :

```python
donnees["joueurs"].append({"pseudo": "Zoé", "niveau": 3, "en_ligne": True})

with open("joueurs.json", "w", encoding="utf-8") as f:
    json.dump(donnees, f, ensure_ascii=False, indent=2)
```

Deux options changent tout :

- **`indent=2`** produit un fichier aéré et lisible, au lieu d'une seule longue ligne ;
- **`ensure_ascii=False`** conserve les accents tels quels. Sans elle, « Zoé » serait écrit `"Zoé"` : c'est
  valide, mais illisible pour un humain.

Pensez aussi à préciser `encoding="utf-8"` à l'ouverture des fichiers, pour éviter les problèmes d'accents sous
Windows.

## Fichier ou texte : load et loads

Le module propose deux versions de chaque fonction :

| Fonction | Rôle |
|---|---|
| `json.load(fichier)` | Lit du JSON depuis un fichier ouvert |
| `json.loads(texte)` | Lit du JSON depuis une chaîne de caractères (le « s » signifie *string*) |
| `json.dump(donnees, fichier)` | Écrit du JSON dans un fichier |
| `json.dumps(donnees)` | Renvoie le JSON sous forme de chaîne |

`loads` est très utile avec les API web, qui renvoient du JSON sous forme de texte. La
[documentation officielle du module json](https://docs.python.org/fr/3/library/json.html) détaille toutes les
options.

## Ce que ça change pour vous

1. **Six types, une syntaxe stricte** : guillemets doubles, pas de virgule finale, pas de commentaires.
2. **`json.load` et `json.dump`** suffisent pour lire et écrire des fichiers, avec `indent=2` et
   `ensure_ascii=False` pour un résultat lisible.
3. **`python -m json.tool`** vérifie un fichier en une commande. Pour vos projets, pensez à travailler dans un
   [environnement virtuel](/blog/environnements-virtuels-python/).

*Informations à jour au 28 novembre 2026.*
