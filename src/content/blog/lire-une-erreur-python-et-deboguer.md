---
title: "Lire une erreur Python et déboguer pas à pas : la méthode"
description: "Traceback, KeyError, TypeError, IndexError : comment lire un message d'erreur Python de bas en haut, reconnaître les erreurs les plus courantes et utiliser le débogueur intégré pour trouver la cause. Exemples testés."
pubDate: 2026-11-30T08:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Débogage", "Guide"]
---

Un programme qui plante affiche un long message rouge qui semble décourageant. Pourtant, ce message, le **traceback**,
dit presque toujours exactement où et pourquoi le problème est survenu. Savoir le lire fait gagner un temps
considérable. Voici comment le décrypter, reconnaître les erreurs les plus fréquentes, et utiliser le débogueur
intégré à Python quand cela ne suffit pas.

## Lire un traceback de bas en haut

Prenons un petit programme, `panier.py`, qui calcule un prix moyen :

```python
def prix_moyen(prix):
    return sum(prix) / len(prix)

def resume(panier):
    moyenne = prix_moyen(panier["prix"])
    return f"{len(panier['prix'])} articles, moyenne {moyenne:.2f} €"

print(resume({"prix": [12.5, 7.5, 20.0]}))
print(resume({"prix": []}))
```

Le premier appel fonctionne, le second plante :

```text
3 articles, moyenne 13.33 €
Traceback (most recent call last):
  File "panier.py", line 9, in <module>
    print(resume({"prix": []}))
  File "panier.py", line 5, in resume
    moyenne = prix_moyen(panier["prix"])
  File "panier.py", line 2, in prix_moyen
    return sum(prix) / len(prix)
ZeroDivisionError: division by zero
```

La règle d'or : **commencez par la dernière ligne**.

1. **La dernière ligne** donne le type d'erreur et sa cause : `ZeroDivisionError: division by zero`, une division par
   zéro.
2. **Juste au-dessus**, le fichier et la ligne où l'erreur s'est produite : ligne 2, dans `prix_moyen`.
3. **En remontant**, le chemin suivi pour arriver là : la ligne 9 a appelé `resume`, qui a appelé `prix_moyen`. C'est
   souvent là, plus haut, que se trouve la vraie cause : ici, un panier vide.

Les versions récentes de Python ajoutent même des repères `~~~^^^` sous la ligne fautive pour pointer l'endroit exact.

La correction consiste à traiter le cas du panier vide :

```python
def prix_moyen(prix):
    if not prix:
        return 0.0
    return sum(prix) / len(prix)
```

## Les erreurs les plus courantes

| Erreur | Exemple de message | Cause habituelle |
|---|---|---|
| `NameError` | `name 'nom' is not defined` | Variable mal orthographiée ou utilisée avant d'être créée |
| `TypeError` | `can only concatenate str (not "int") to str` | Mélange de types, ici du texte et un nombre : utilisez `str(3)` ou une f-string |
| `KeyError` | `KeyError: 'age'` | Clé absente d'un dictionnaire : vérifiez-la, ou utilisez `.get("age")` |
| `IndexError` | `list index out of range` | Position qui n'existe pas : une liste de 3 éléments va de 0 à 2 |
| `ValueError` | `invalid literal for int() with base 10: 'douze'` | Bon type mais valeur impossible à convertir |
| `ModuleNotFoundError` | `No module named 'requets'` | Faute de frappe, ou bibliothèque non installée dans l'environnement utilisé |
| `AttributeError` | `'NoneType' object has no attribute …` | Une fonction a renvoyé `None` au lieu de l'objet attendu |

Pour `ModuleNotFoundError`, vérifiez aussi que vous lancez le programme dans le bon
[environnement virtuel](/blog/environnements-virtuels-python/) : c'est la cause la plus fréquente.

## La méthode pour trouver un bug

1. **Lisez le message en entier**, en partant du bas. Copiez la dernière ligne dans un moteur de recherche si elle ne
   vous dit rien.
2. **Reproduisez le problème** avec le plus petit exemple possible.
3. **Affichez les valeurs** suspectes avec `print()` juste avant la ligne qui plante : très souvent, une variable ne
   contient pas ce que vous croyez.
4. **Changez une seule chose à la fois**, et relancez.
5. **Une fois corrigé, écrivez un test** qui reproduit le bug, pour qu'il ne revienne pas : notre guide de
   [pytest](/blog/tests-automatises-python-pytest/) montre comment.

## Le débogueur intégré : breakpoint()

Quand les `print()` ne suffisent plus, Python intègre un débogueur, **pdb**. Ajoutez simplement `breakpoint()` à
l'endroit voulu :

```python
def prix_moyen(prix):
    breakpoint()
    return sum(prix) / len(prix)

print(prix_moyen([12.5, 7.5, 20.0]))
```

Au lancement, le programme s'arrête et affiche une invite `(Pdb)`. Vous pouvez alors examiner les variables :

```text
(Pdb) p prix
[12.5, 7.5, 20.0]
(Pdb) p len(prix)
3
(Pdb) c
13.333333333333334
```

Les commandes essentielles :

| Commande | Effet |
|---|---|
| `p variable` | Afficher la valeur d'une variable ou d'une expression |
| `n` | Exécuter la ligne suivante |
| `s` | Entrer dans la fonction appelée |
| `c` | Continuer jusqu'au prochain point d'arrêt |
| `l` | Afficher le code autour de la ligne courante |
| `q` | Quitter |

Pensez à retirer les `breakpoint()` une fois le bug corrigé. Les éditeurs comme VS Code ou PyCharm proposent le même
principe de façon graphique : un clic dans la marge pose un point d'arrêt.

La [documentation officielle de pdb](https://docs.python.org/fr/3/library/pdb.html) détaille toutes les commandes.

## Ce que ça change pour vous

1. **Lisez le traceback de bas en haut** : type d'erreur, ligne fautive, puis le chemin qui y mène.
2. **Reconnaissez les erreurs courantes** : `KeyError`, `TypeError`, `IndexError` ont presque toujours la même cause.
3. **`print()` d'abord, `breakpoint()` ensuite**, et un test pour verrouiller la correction.

*Informations à jour au 30 novembre 2026.*
