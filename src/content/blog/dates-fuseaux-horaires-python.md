---
title: "Dates et fuseaux horaires en Python : éviter les pièges avec datetime et zoneinfo"
description: "Une heure de décalage dans un rapport, une erreur en soustrayant deux dates, un rappel qui saute au changement d'heure : les dates sont un piège classique. Ce guide explique dates naïves et conscientes, zoneinfo, l'UTC et le format ISO 8601."
pubDate: 2026-12-19T11:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "Dates", "Fuseaux horaires", "Guide"]
---

Manipuler des dates semble simple, jusqu'au jour où un rapport affiche une heure de décalage, où Python refuse de
soustraire deux dates, ou où une tâche planifiée saute au **changement d'heure**. Ces bugs viennent presque toujours
des **fuseaux horaires**. Bonne nouvelle : la bibliothèque standard de Python fournit tout ce qu'il faut, avec les
modules [`datetime`](https://docs.python.org/3/library/datetime.html) et
[`zoneinfo`](https://docs.python.org/3/library/zoneinfo.html). Tous les exemples ci-dessous ont été testés.

## Dates naïves et dates conscientes

Python distingue deux sortes de `datetime` :

- une date **naïve** n'a pas de fuseau horaire : « 19 décembre, 15 h », mais 15 h où ?
- une date **consciente** (*aware*) connaît son fuseau : « 19 décembre, 15 h, heure de Paris ».

Le piège : `datetime.now()` renvoie une date **naïve**, alors que `datetime.now(timezone.utc)` renvoie une date
consciente.

```python
from datetime import datetime, timezone

print(datetime.now().tzinfo)              # None : date naïve
print(datetime.now(timezone.utc).tzinfo)  # UTC : date consciente
```

Et Python refuse de mélanger les deux :

```python
datetime(2026, 12, 19) - datetime.now(timezone.utc)
# TypeError: can't subtract offset-naive and offset-aware datetimes
```

Cette erreur est en réalité une protection : sans fuseau, Python ne peut pas savoir combien de temps sépare vraiment
les deux dates. Si vous la rencontrez, notre guide pour [lire une erreur Python](/blog/lire-une-erreur-python-et-deboguer/)
aide à remonter jusqu'à la ligne fautive.

## Utiliser les fuseaux avec zoneinfo

Depuis Python 3.9, le module `zoneinfo` donne accès à la base officielle des fuseaux horaires, avec leurs noms
standards comme `Europe/Paris` ou `America/New_York` :

```python
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

paris = ZoneInfo("Europe/Paris")
rdv = datetime(2026, 12, 19, 15, 0, tzinfo=paris)

print(rdv.isoformat())                                   # 2026-12-19T15:00:00+01:00
print(rdv.astimezone(ZoneInfo("America/New_York")))      # 2026-12-19 09:00:00-05:00
print(rdv.astimezone(timezone.utc))                      # 2026-12-19 14:00:00+00:00
```

La méthode `astimezone()` convertit une date d'un fuseau à l'autre : c'est le même instant, affiché autrement.

**Sous Windows**, la base des fuseaux n'est pas fournie par le système : installez le paquet `tzdata` avec
`pip install tzdata`, sinon `ZoneInfo("Europe/Paris")` lève une erreur.

## Le piège du changement d'heure

En France, on passe à l'heure d'été le dernier dimanche de mars. En 2026, c'était le 29 mars : à 2 h du matin, il était
soudain 3 h. Conséquence : ajouter « un jour » ne veut pas toujours dire ajouter 24 heures.

```python
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo

paris = ZoneInfo("Europe/Paris")
avant = datetime(2026, 3, 28, 12, 0, tzinfo=paris)
apres = avant + timedelta(days=1)

print(apres)  # 2026-03-29 12:00:00+02:00 : toujours midi à Paris
print(apres.astimezone(timezone.utc) - avant.astimezone(timezone.utc))  # 23:00:00
```

Python garde la même heure locale (midi), mais il ne s'est écoulé que 23 heures réelles. Selon votre besoin (« tous les
jours à midi » ou « toutes les 24 heures »), le bon calcul n'est pas le même.

À l'automne, c'est l'inverse : une heure se répète. Le 25 octobre 2026, 2 h 30 a existé deux fois. Python lève
l'ambiguïté avec l'attribut `fold` : `fold=0` désigne la première occurrence (heure d'été, UTC+2), `fold=1` la seconde
(heure d'hiver, UTC+1).

## La règle d'or : stocker en UTC, afficher en local

Pour éviter la plupart des problèmes, suivez un principe simple :

| Étape | Ce qu'il faut faire |
|---|---|
| **Enregistrer** (base de données, fichier, API) | Une date consciente en **UTC** |
| **Échanger** | Le format **ISO 8601**, par exemple `2026-12-19T14:00:00Z` |
| **Afficher** | Convertir dans le fuseau de l'utilisateur au dernier moment |

L'UTC n'a ni heure d'été ni ambiguïté : c'est une référence stable. Le format ISO 8601 se lit et s'écrit facilement, et
il est compris par la plupart des langages et des bases de données, comme on le voit avec le
[format JSON](/blog/json-explique-simplement/) qui l'utilise souvent pour les dates. Depuis Python 3.11,
`datetime.fromisoformat()` accepte aussi le `Z` final, qui signifie UTC :

```python
datetime.fromisoformat("2026-12-19T14:00:00Z")  # 2026-12-19 14:00:00+00:00
```

Pour l'affichage, `strftime()` formate la date à la française :

```python
rdv.strftime("%d/%m/%Y %H:%M")  # 19/12/2026 15:00
```

## Ce que ça change pour vous

1. **Bannissez les dates naïves** dans le code qui compte : utilisez `datetime.now(timezone.utc)` plutôt que
   `datetime.now()`.
2. **Stockez en UTC, affichez en local** : vos calculs restent justes, quel que soit le fuseau de vos utilisateurs.
3. **Testez les changements d'heure** : ajoutez à vos tests des dates proches du dernier dimanche de mars et d'octobre,
   là où se cachent les bugs les plus sournois.

*Informations à jour au 19 décembre 2026.*
