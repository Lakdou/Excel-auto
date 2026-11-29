---
title: "Écrire son premier script Bash : automatiser ses tâches en ligne de commande"
description: "Variables, arguments, conditions, boucles, codes de sortie : les bases du script Bash à travers un exemple concret et testé, un script de sauvegarde, avec les bonnes pratiques pour éviter les pièges."
pubDate: 2026-11-29T16:50:00Z
category: dev
kind: guide
icon: code
tags: ["Bash", "Terminal", "Guide"]
---

Vous tapez souvent les mêmes commandes dans le terminal ? Un **script Bash** permet de les regrouper dans un fichier
et de les lancer en une seule fois. Bash est le langage de commande par défaut de la plupart des systèmes Linux, et il
est disponible sur macOS et sous Windows via WSL. Construisons pas à pas un script utile : une sauvegarde automatique
d'un dossier.

Si le terminal vous est encore peu familier, commencez par notre guide des
[commandes de base du terminal](/blog/terminal-commandes-de-base/).

## Le script complet

Voici le résultat final, que nous allons décortiquer. Enregistrez-le dans un fichier `sauvegarde.sh` :

```bash
#!/usr/bin/env bash
set -euo pipefail

# Utilisation : ./sauvegarde.sh <dossier>
if [ "$#" -ne 1 ]; then
  echo "Utilisation : $0 <dossier>" >&2
  exit 1
fi

source_dir="$1"
if [ ! -d "$source_dir" ]; then
  echo "Erreur : le dossier « $source_dir » n'existe pas." >&2
  exit 1
fi

date_jour=$(date +%Y-%m-%d)
archive="sauvegarde-${date_jour}.tar.gz"

tar -czf "$archive" "$source_dir"
echo "Sauvegarde créée : $archive"

for fichier in "$source_dir"/*; do
  echo " - $(basename "$fichier")"
done
```

Rendez-le exécutable, puis lancez-le :

```bash
chmod +x sauvegarde.sh
./sauvegarde.sh photos
```

Résultat, avec un dossier `photos` contenant deux images :

```text
Sauvegarde créée : sauvegarde-2026-11-29.tar.gz
 - a.jpg
 - b.jpg
```

## La première ligne : le shebang

`#!/usr/bin/env bash` indique au système quel programme doit exécuter le fichier. Cette forme cherche Bash là où il est
installé, ce qui rend le script plus portable.

## Le filet de sécurité : set -euo pipefail

Cette ligne change le comportement par défaut de Bash, beaucoup trop tolérant :

| Option | Effet |
|---|---|
| `-e` | Le script s'arrête dès qu'une commande échoue |
| `-u` | Utiliser une variable non définie provoque une erreur, au lieu de la remplacer par du vide |
| `-o pipefail` | Une erreur au milieu d'un enchaînement de commandes (`a \| b`) n'est plus ignorée |

C'est une excellente habitude : sans elle, un script peut continuer après une erreur et faire des dégâts.

## Les variables et les arguments

- On crée une variable **sans espace** autour du signe égal : `archive="sauvegarde.tar.gz"`.
- On la lit avec un `$` devant : `"$archive"`, ou `"${date_jour}"` pour la coller à du texte.
- `$(commande)` récupère le résultat d'une commande : `$(date +%Y-%m-%d)` donne la date du jour.
- Les arguments passés au script sont dans `$1`, `$2`… ; `$#` donne leur nombre, et `$0` le nom du script.

## Les conditions

`if [ condition ]; then … fi` exécute un bloc si la condition est vraie. Quelques tests courants :

| Test | Vrai si… |
|---|---|
| `[ -d "$x" ]` | `$x` est un dossier qui existe |
| `[ -f "$x" ]` | `$x` est un fichier qui existe |
| `[ "$a" = "$b" ]` | les deux textes sont identiques |
| `[ "$n" -ne 1 ]` | le nombre `$n` est différent de 1 |

Le point d'exclamation inverse un test : `[ ! -d "$x" ]` signifie « n'est pas un dossier ». Attention : les espaces à
l'intérieur des crochets sont obligatoires.

## Les boucles

`for fichier in "$source_dir"/*; do … done` répète un bloc pour chaque fichier du dossier. La variable `fichier`
prend tour à tour chaque valeur.

## Les codes de sortie

Chaque commande renvoie un **code de sortie** : `0` signifie succès, tout autre nombre une erreur. Notre script utilise
`exit 1` en cas de problème. Les messages d'erreur sont envoyés vers la sortie d'erreur avec `>&2`, pour ne pas être
mélangés aux résultats normaux.

## Les pièges classiques

1. **Toujours mettre les variables entre guillemets** : `"$fichier"` plutôt que `$fichier`. Sans guillemets, un nom
   contenant des espaces est découpé en plusieurs morceaux.
2. **Pas d'espace autour du `=`** lors d'une affectation : `nom = valeur` ne fonctionne pas.
3. **Testez sur des copies** avant de lancer un script qui supprime ou déplace des fichiers.

Pour lancer ce script automatiquement chaque nuit, voyez notre guide pour
[lancer un script à heure fixe](/blog/lancer-un-script-automatiquement/), et la
[documentation officielle de Bash](https://www.gnu.org/software/bash/manual/) pour aller plus loin.

## Ce que ça change pour vous

1. **Un fichier, un `chmod +x`, et vos commandes répétitives tiennent en une ligne.**
2. **Commencez toujours par `set -euo pipefail`** et mettez vos variables entre guillemets.
3. **Vérifiez les arguments et renvoyez des codes de sortie clairs** : votre script sera fiable et réutilisable.

*Informations à jour au 29 novembre 2026.*
