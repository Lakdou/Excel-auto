---
title: "Encodage UTF-8 : en finir avec les « Ã© » et autres caractères bizarres"
description: "Un « é » qui devient « Ã© », un CSV illisible dans Excel, une UnicodeDecodeError en Python : tout vient de l'encodage. Ce guide explique ce qu'est UTF-8, pourquoi les accents se cassent et comment régler le problème pour de bon."
pubDate: 2026-12-18T23:50:00Z
category: dev
kind: guide
icon: code
tags: ["UTF-8", "Python", "Encodage", "Guide"]
---

Vous ouvrez un fichier et « café » s'affiche « cafÃ© ». Ou Excel transforme vos accents en symboles étranges. Ou
Python s'arrête sur une `UnicodeDecodeError`. Dans les trois cas, le coupable est le même : **un problème
d'encodage**. Un fichier a été écrit avec une règle et relu avec une autre. Bonne nouvelle : une fois le principe
compris, ces bugs se règlent en quelques secondes.

## Un fichier texte, ce n'est que des octets

Un ordinateur ne stocke pas des lettres, il stocke des **octets**, des nombres de 0 à 255. Un **encodage** est la table
de correspondance qui dit quel octet (ou quelle suite d'octets) représente quel caractère.

Pour les lettres sans accent, presque tous les encodages sont d'accord, car ils reprennent la vieille table ASCII.
C'est pour les accents, l'euro ou les emojis que tout se complique :

| Caractère | En UTF-8 | En Latin-1 / Windows-1252 |
|---|---|---|
| `a` | 1 octet : `61` | 1 octet : `61` |
| `é` | 2 octets : `C3 A9` | 1 octet : `E9` |
| `€` | 3 octets : `E2 82 AC` | 1 octet : `80` (Windows-1252 seulement) |
| `😀` | 4 octets : `F0 9F 98 80` | impossible |

**UTF-8** est l'encodage d'Unicode, la norme qui recense les caractères de toutes les langues. Il code chaque
caractère sur 1 à 4 octets et peut tout représenter. C'est aujourd'hui l'encodage dominant du web et l'encodage par
défaut de la plupart des outils modernes. **Latin-1** (ISO-8859-1) et **Windows-1252** sont des encodages plus
anciens, sur un seul octet, encore très présents dans les vieux fichiers et sous Windows.

## Pourquoi « é » devient « Ã© »

Le « Ã© » est la signature d'un fichier **écrit en UTF-8 mais relu en Latin-1 ou Windows-1252**. Le « é » est stocké
sur deux octets, `C3 A9`. Un programme qui croit lire du Latin-1 traduit chaque octet séparément : `C3` donne « Ã » et
`A9` donne « © ». Résultat : « Ã© ».

Le cas inverse existe aussi. Un fichier écrit en Latin-1 contient `E9` pour « é ». Relu en UTF-8, cet octet seul n'est
pas valide : on obtient un « � » (caractère de remplacement) ou une erreur.

On peut le vérifier en Python :

```python
print("café".encode("utf-8").decode("latin-1"))   # cafÃ©
print("cafÃ©".encode("latin-1").decode("utf-8"))  # café : on répare !
b"caf\xe9".decode("utf-8")  # UnicodeDecodeError
```

La deuxième ligne montre une astuce utile : un texte « cassé » de cette façon peut souvent être réparé en refaisant le
chemin à l'envers.

## En Python : toujours préciser l'encodage

L'encodage utilisé par défaut par `open()` dépend du système et de la version de Python. Sous Windows, il a longtemps
été l'encodage local (Windows-1252 en France) et non UTF-8. Un script qui marche sur un Mac peut donc casser les
accents sur un PC. La règle d'or : **écrivez toujours l'encodage explicitement**.

```python
with open("notes.txt", "r", encoding="utf-8") as f:
    texte = f.read()

with open("sortie.txt", "w", encoding="utf-8") as f:
    f.write(texte)
```

Si vous devez lire un fichier dont vous ignorez l'encodage, essayez UTF-8 d'abord, puis Windows-1252
(`encoding="cp1252"`). En dernier recours, `errors="replace"` remplace les octets invalides par « � » au lieu de
planter : pratique pour inspecter un fichier, mais vous perdez des caractères.

## Le cas Excel et les fichiers CSV

Excel est la source de confusion numéro un. Quand il ouvre un CSV par double-clic, il ne devine pas toujours qu'il est
en UTF-8 et peut le lire avec l'encodage local de Windows : on retrouve les « Ã© ».

La solution la plus simple est d'ajouter une **BOM** (*byte order mark*), trois octets invisibles (`EF BB BF`) placés
au début du fichier. Ils signalent à Excel que le fichier est en UTF-8. En Python, il suffit d'utiliser l'encodage
`utf-8-sig` :

```python
with open("export.csv", "w", encoding="utf-8-sig", newline="") as f:
    f.write("nom;ville\nÉlodie;Orléans\n")
```

Pour relire ce fichier, utilisez aussi `utf-8-sig` : avec `utf-8` simple, la BOM resterait collée au premier mot de
l'en-tête. Autre option côté Excel : passer par **Données > À partir d'un fichier texte/CSV** et choisir l'origine
« 65001 : Unicode (UTF-8) ». Si vous manipulez souvent des classeurs, notre guide pour
[automatiser Excel avec Python](/blog/automatiser-excel-avec-python/) vous évitera bien des exports manuels.

## Diagnostiquer et convertir en ligne de commande

Sous Linux et macOS, la commande `file` donne une bonne estimation de l'encodage d'un fichier, et `iconv` le convertit :

```bash
file notes.txt
# notes.txt: ISO-8859 text
iconv -f latin1 -t utf-8 notes.txt > notes-utf8.txt
```

Dans les éditeurs de code comme VS Code, l'encodage du fichier ouvert s'affiche dans la barre d'état, en bas à droite.
Un clic dessus permet de le **rouvrir** avec un autre encodage (pour vérifier) ou de **l'enregistrer** dans un autre
(pour convertir).

## Ce que ça change pour vous

1. **Adoptez UTF-8 partout** : fichiers, éditeur, base de données, pages web (avec la balise `<meta charset="utf-8">`).
   C'est l'encodage qui gère tous les caractères.
2. **Écrivez `encoding="utf-8"` dans chaque `open()`** : votre code se comportera de la même façon sur tous les
   systèmes.
3. **Reconnaissez les symptômes** : « Ã© » veut dire UTF-8 lu comme Latin-1 ; « � » ou une `UnicodeDecodeError` veulent
   dire l'inverse. Le même réflexe s'applique aux échanges de données, comme on le voit avec le
   [format JSON](/blog/json-explique-simplement/), qui impose UTF-8.

*Informations à jour au 18 décembre 2026.*
