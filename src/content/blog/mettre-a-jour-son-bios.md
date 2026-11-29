---
title: "Mettre à jour le BIOS de sa carte mère : quand et comment le faire sans risque"
description: "Pourquoi mettre à jour son BIOS, quand s'en abstenir, comment connaître sa version et flasher en toute sécurité depuis une clé USB, y compris avec le bouton Flashback, sans processeur compatible."
pubDate: 2026-11-29T00:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "BIOS", "Guide"]
---

Le **BIOS** (aujourd'hui appelé **UEFI** sur les PC modernes) est le petit logiciel intégré à la carte mère : il
démarre le PC, reconnaît les composants et règle la mémoire, le processeur ou l'ordre de démarrage. Comme tout
logiciel, il reçoit des mises à jour. Elles peuvent être indispensables… ou parfaitement inutiles. Voici comment
décider, puis procéder sans risque.

## Faut-il vraiment mettre à jour ?

La règle d'or : **on ne met pas à jour un BIOS « pour le plaisir »**. Une mise à jour se justifie dans quelques
situations précises :

| Situation | Pourquoi mettre à jour |
|---|---|
| Vous installez un **nouveau processeur** | Les processeurs sortis après la carte mère ont souvent besoin d'une version récente pour être reconnus |
| **Instabilité** ou mémoire capricieuse | Les mises à jour améliorent souvent la compatibilité avec les barrettes de RAM et leurs profils XMP / EXPO |
| **Faille de sécurité** corrigée | Les fabricants publient des correctifs pour le firmware et le microcode du processeur |
| Un **problème connu** décrit dans les notes de version | Si la correction vous concerne directement |

Si votre PC fonctionne parfaitement et qu'aucune de ces raisons ne s'applique, vous pouvez attendre. Lisez
toujours les **notes de version** sur le site du fabricant : elles indiquent ce que chaque version corrige.

## 1. Identifier sa carte mère et sa version actuelle

Il vous faut le **modèle exact** de la carte mère et la version du BIOS installée.

- **Sous Windows** : touches Windows + R, tapez `msinfo32`, puis Entrée. La fenêtre « Informations système »
  affiche le fabricant et le modèle de la carte mère, ainsi que la version et la date du BIOS.
- **Avec PowerShell** : la commande suivante affiche directement la version.

```powershell
Get-CimInstance Win32_BIOS | Select-Object Manufacturer, SMBIOSBIOSVersion, ReleaseDate
```

- **Sous Linux** : `sudo dmidecode -s bios-version`.

Attention aux variantes : un même modèle peut exister en plusieurs **révisions** (par exemple « rev. 1.0 » et
« rev. 1.1 »), parfois avec des BIOS différents. La révision est généralement imprimée sur la carte mère.

## 2. Télécharger le bon fichier

Rendez-vous uniquement sur le **site officiel du fabricant** de la carte mère, dans la page d'assistance de votre
modèle exact. Préférez la dernière version **stable** : les versions marquées « bêta » ne sont utiles que si elles
corrigent un problème qui vous concerne.

Sur les **PC portables** et les PC de marque, la mise à jour passe le plus souvent par l'outil du fabricant, voire
par Windows Update : suivez alors leur procédure plutôt qu'une méthode manuelle.

## 3. Flasher depuis le BIOS, avec une clé USB

C'est la méthode la plus sûre sur un PC monté soi-même :

1. **Formatez une clé USB en FAT32** et copiez-y le fichier du BIOS (décompressé s'il est livré en archive).
2. **Notez ou photographiez vos réglages** actuels (profil mémoire, ordre de démarrage, courbes de ventilation) :
   une mise à jour les remet généralement à zéro.
3. Redémarrez et entrez dans le BIOS (souvent avec la touche **Suppr** ou **F2** au démarrage).
4. Lancez l'outil de mise à jour intégré : il s'appelle par exemple **EZ Flash** chez ASUS, **M-Flash** chez MSI,
   **Q-Flash** chez Gigabyte ou **Instant Flash** chez ASRock.
5. Sélectionnez le fichier sur la clé, confirmez, puis **ne touchez plus à rien** jusqu'au redémarrage
   automatique. L'opération prend quelques minutes, et le PC peut redémarrer plusieurs fois.

## Le bouton Flashback : la roue de secours

De nombreuses cartes mères récentes ont un bouton dédié à l'arrière, sous le nom de **BIOS FlashBack** chez ASUS
et ASRock, **Flash BIOS Button** chez MSI ou **Q-Flash Plus** chez Gigabyte. Il permet de mettre à jour le BIOS
**sans processeur compatible**, parfois même sans processeur ni mémoire installés. Très pratique quand le nouveau
processeur n'est pas reconnu par l'ancienne version.

Le fichier doit alors souvent être **renommé** d'une façon précise et placé dans un port USB désigné : le manuel de
votre carte mère indique la marche à suivre exacte.

## Les règles de sécurité

1. **Ne coupez jamais le courant** pendant la mise à jour : c'est le seul vrai risque de rendre la carte mère
   inutilisable. Évitez de flasher pendant un orage ; un onduleur est un plus.
2. **Un seul fichier, le bon** : vérifiez deux fois le modèle et la révision.
3. **Pas de mise à jour depuis Windows** avec des outils non officiels.
4. **Sachez que certaines mises à jour sont à sens unique** : le fabricant peut empêcher de revenir à une version
   antérieure. Les notes de version le précisent.

## Après la mise à jour

Entrez de nouveau dans le BIOS pour **réappliquer vos réglages** : le profil mémoire XMP ou EXPO en particulier,
souvent désactivé après une mise à jour, comme l'explique notre guide pour
[monter son PC pendant la pénurie](/blog/monter-son-pc-gamer-pendant-la-penurie/). Vérifiez aussi que les
températures restent normales, avec les outils présentés dans notre guide pour
[refroidir son PC](/blog/refroidir-son-pc-temperatures-et-ventilation/).

## Ce que ça change pour vous

1. **Mettez à jour pour une raison précise** : nouveau processeur, instabilité, sécurité.
2. **Site officiel, modèle exact, clé USB en FAT32** : la méthode la plus sûre passe par l'outil intégré au BIOS.
3. **Jamais de coupure de courant**, et pensez à réactiver le profil mémoire ensuite.

*Informations à jour au 29 novembre 2026.*
