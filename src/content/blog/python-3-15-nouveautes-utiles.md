---
title: "Python 3.15 : les nouveautés vraiment utiles, exemples à l'appui"
description: "Imports paresseux, frozendict, UTF-8 par défaut, profileur intégré : Python 3.15 apporte des changements concrets pour le code de tous les jours. Tour d'horizon avec des exemples testés, et ce qu'il faut vérifier avant de migrer."
pubDate: 2026-12-19T07:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Python 3.15", "Nouveautés", "Guide"]
---

Python 3.15 est sorti cet automne, et sa troisième mise à jour de maintenance, la 3.15.3, a été publiée début décembre,
comme l'annonce le [blog officiel de Python](https://blog.python.org/2026/12/python-3153-31411/). C'est donc le bon
moment pour regarder ce que cette version change concrètement. Voici les nouveautés les plus utiles au quotidien, avec
des exemples que nous avons testés. La liste complète se trouve dans la page officielle
[What's New in Python 3.15](https://docs.python.org/3/whatsnew/3.15.html).

## 1. Les imports paresseux avec `lazy import`

C'est la nouveauté phare. Un **import paresseux** ne charge le module qu'au moment où on l'utilise vraiment, et non au
démarrage du programme :

```python
lazy import json
import sys

print("json" in sys.modules)   # False : pas encore chargé
print(json.dumps({"ok": True}))
print("json" in sys.modules)   # True : chargé à la première utilisation
```

L'intérêt est surtout le **temps de démarrage**. Un outil en ligne de commande qui importe de grosses bibliothèques
pour des options rarement utilisées démarre plus vite si ces imports sont paresseux. La forme
`lazy from json import dumps` fonctionne aussi.

Deux points à connaître :

- `lazy import` n'est autorisé qu'**au niveau du module**. Dans une fonction, Python lève une `SyntaxError`.
- Une erreur d'import arrive **à la première utilisation**, pas au démarrage. Un module mal orthographié ne plantera
  qu'au moment où le code s'en sert, ce qui peut retarder la découverte d'un bug. Gardez des
  [tests automatisés](/blog/tests-automatises-python-pytest/) qui passent par ces chemins.

## 2. `frozendict`, le dictionnaire non modifiable

Python avait déjà `frozenset` pour les ensembles. Il a désormais un **dictionnaire figé**, disponible sans import :

```python
config = frozendict(host="localhost", port=8080)
config["port"] = 9000   # TypeError : impossible de modifier
```

Un `frozendict` est **hachable** : on peut l'utiliser comme clé d'un autre dictionnaire ou le mettre dans un ensemble,
ce qui est impossible avec un `dict` classique. C'est idéal pour des configurations qui ne doivent pas changer, ou pour
du cache.

## 3. Le déballage dans les compréhensions

On peut maintenant utiliser `*` et `**` directement dans une compréhension pour **aplatir** des listes ou **fusionner**
des dictionnaires :

```python
listes = [[1, 2], [3], [4, 5]]
print([*l for l in listes])        # [1, 2, 3, 4, 5]

dicts = [{"a": 1}, {"b": 2}]
print({**d for d in dicts})        # {'a': 1, 'b': 2}
```

Avant, il fallait une double boucle (`[x for l in listes for x in l]`) ou `itertools.chain`. La nouvelle écriture est
plus lisible.

## 4. `sentinel`, pour les valeurs « absentes »

Beaucoup de bibliothèques ont besoin d'une valeur spéciale pour dire « aucun argument fourni », distincte de `None`. On
écrivait souvent `MISSING = object()`, avec un affichage peu parlant. Le nouveau `sentinel` donne une valeur unique au
nom lisible :

```python
MISSING = sentinel("MISSING")
print(repr(MISSING))   # MISSING

def lire(cle, defaut=MISSING):
    if defaut is MISSING:
        ...
```

## 5. UTF-8 par défaut, partout

Changement discret mais important : Python 3.15 active le **mode UTF-8 par défaut**. `open()` sans paramètre
`encoding` lit et écrit donc en UTF-8 sur tous les systèmes, y compris Windows, où l'encodage local était utilisé
jusqu'ici. Fini une bonne partie des accents cassés entre un Mac et un PC, un problème expliqué dans notre guide sur
[l'encodage UTF-8](/blog/encodage-utf-8-caracteres-bizarres/). Écrire `encoding="utf-8"` explicitement reste une bonne
habitude si votre code doit aussi tourner sur d'anciennes versions.

## 6. Un profileur par échantillonnage intégré

Pour savoir où un programme passe son temps, Python 3.15 inclut un **profileur par échantillonnage** : il observe le
programme à intervalles réguliers, ce qui le ralentit très peu.

```bash
python -m profiling.sampling run mon_script.py
```

Il affiche un tableau des fonctions les plus gourmandes. La sous-commande `attach` permet même de s'attacher à un
processus déjà en cours d'exécution, pratique pour diagnostiquer un serveur lent sans le redémarrer.

## Avant de migrer

| Étape | Pourquoi |
|---|---|
| Vérifier vos dépendances | Certaines bibliothèques compilées publient leurs versions pour 3.15 avec un temps de retard |
| Lancer vos tests en 3.15 | Pour repérer les fonctions supprimées ou dépréciées |
| Créer un environnement dédié | Pour tester sans casser votre installation actuelle |

## Ce que ça change pour vous

1. **Testez dans un environnement séparé** : créez un environnement virtuel en 3.15 et faites-y tourner votre projet
   avant de basculer pour de bon.
2. **Profitez des petits gains** : `frozendict`, le déballage dans les compréhensions et `sentinel` simplifient du code
   courant sans rien casser.
3. **Utilisez `lazy import` avec discernement** : il accélère le démarrage, mais déplace les erreurs d'import à plus
   tard. Réservez-le aux modules lourds et peu utilisés.

*Informations à jour au 19 décembre 2026.*
