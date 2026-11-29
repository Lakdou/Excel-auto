---
title: "Tests automatisés en Python : premiers pas avec pytest"
description: "Pourquoi tester son code, comment écrire et lancer ses premiers tests avec pytest, vérifier les erreurs, tester plusieurs cas d'un coup et lire un échec. Exemples testés, prêts à copier."
pubDate: 2026-11-29T12:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Tests", "Guide"]
---

Vous modifiez une fonction, et trois jours plus tard, une autre partie du programme ne marche plus. Les **tests
automatisés** évitent ce scénario : de petits programmes qui vérifient que votre code fait bien ce qu'il doit faire, et
que l'on relance en une commande après chaque modification. En Python, l'outil le plus utilisé pour cela s'appelle
**pytest**. Voici comment démarrer.

## Installer pytest

Dans votre projet, idéalement au sein d'un [environnement virtuel](/blog/environnements-virtuels-python/) :

```bash
pip install pytest
```

## Le code à tester

Prenons une fonction simple, dans un fichier `prix.py`, qui calcule un prix TTC :

```python
def prix_ttc(prix_ht, taux=0.20):
    if prix_ht < 0:
        raise ValueError("Le prix ne peut pas être négatif")
    return round(prix_ht * (1 + taux), 2)
```

## Écrire ses premiers tests

Créez un fichier dont le nom commence par `test_`, par exemple `test_prix.py`. Chaque test est une fonction dont le nom
commence aussi par `test_`, et qui utilise le mot-clé `assert` pour vérifier un résultat :

```python
import pytest
from prix import prix_ttc

def test_prix_ttc_taux_normal():
    assert prix_ttc(100) == 120.0

def test_prix_ttc_taux_reduit():
    assert prix_ttc(100, taux=0.055) == 105.5
```

C'est tout : pas de classe à créer ni de syntaxe compliquée. `assert` vérifie simplement que la condition est vraie.

## Lancer les tests

Depuis le dossier du projet :

```bash
python -m pytest
```

pytest trouve automatiquement tous les fichiers et fonctions qui commencent par `test_`, les exécute, puis affiche un
résumé. Un point par test réussi, et à la fin, par exemple :

```text
6 passed in 0.02s
```

Ajoutez l'option `-v` pour voir le nom de chaque test, ou `-q` pour un affichage plus compact.

## Lire un échec

Supposons une erreur dans le résultat attendu. pytest indique précisément le test concerné et la différence entre la
valeur obtenue et la valeur attendue :

```text
>       assert prix_ttc(100) == 121.0
E       assert 120.0 == 121.0
FAILED test_prix.py::test_prix_ttc_taux_normal - assert 120.0 == 121.0
```

Ici, la fonction renvoie 120.0 alors que le test attendait 121.0. Reste à savoir qui a raison : le code ou le test.

## Vérifier qu'une erreur est bien levée

Un bon test vérifie aussi les cas anormaux. Avec `pytest.raises`, on s'assure qu'une erreur est bien déclenchée :

```python
def test_prix_negatif_refuse():
    with pytest.raises(ValueError):
        prix_ttc(-5)
```

Si la fonction ne lève pas d'erreur `ValueError` pour un prix négatif, le test échoue.

## Tester plusieurs cas d'un coup

Plutôt que d'écrire dix fonctions presque identiques, utilisez `parametrize` : pytest exécute le même test avec chaque
jeu de valeurs.

```python
@pytest.mark.parametrize("ht, ttc", [(0, 0), (10, 12.0), (19.99, 23.99)])
def test_plusieurs_prix(ht, ttc):
    assert prix_ttc(ht) == ttc
```

Chaque cas apparaît comme un test distinct dans le résumé : si l'un échoue, vous savez immédiatement lequel.

## Les bonnes pratiques

1. **Un test, une idée** : chaque test vérifie un comportement précis, avec un nom qui le décrit.
2. **Testez les cas limites** : zéro, valeurs négatives, chaînes vides, listes vides. C'est là que se cachent les bugs.
3. **Lancez les tests souvent**, avant chaque commit. Notre guide des [commandes Git essentielles](/blog/git-commandes-essentielles/)
   vous aide à enregistrer votre travail une fois les tests au vert.
4. **Quand vous corrigez un bug, ajoutez d'abord un test** qui le reproduit : il garantit que le bug ne reviendra pas.
5. **Automatisez** : les services d'intégration continue, comme GitHub Actions, peuvent lancer les tests à chaque envoi
   de code.

La [documentation officielle de pytest](https://docs.pytest.org/) détaille toutes les fonctionnalités, des fixtures aux
greffons.

## Ce que ça change pour vous

1. **Une commande, `python -m pytest`**, vérifie tout votre code en quelques secondes.
2. **Des tests simples** : des fonctions `test_…` et des `assert`, rien de plus pour commencer.
3. **Une vraie tranquillité d'esprit** : vous pouvez modifier votre code sans craindre de casser ce qui fonctionnait.

*Informations à jour au 29 novembre 2026.*
