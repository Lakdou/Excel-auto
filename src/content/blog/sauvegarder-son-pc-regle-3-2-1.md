---
title: "Sauvegarder son PC : la règle 3-2-1, disques externes, NAS et cloud"
description: "Panne de SSD, vol, rançongiciel, fausse manipulation : sans sauvegarde, vos photos et documents peuvent disparaître en un instant. La règle 3-2-1 expliquée simplement, les supports à utiliser et les outils intégrés à Windows et macOS."
pubDate: 2026-11-30T07:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Sauvegarde", "Guide"]
---

Un SSD peut tomber en panne sans prévenir, un ordinateur portable peut être volé, un rançongiciel peut chiffrer tous
vos fichiers, et une simple fausse manipulation peut effacer un dossier entier. Dans tous ces cas, une seule chose
sauve vos photos, vos documents et vos projets : **une sauvegarde récente**. Bonne nouvelle, la mettre en place prend
une heure, puis fonctionne toute seule. Voici la méthode.

## La règle 3-2-1

C'est la référence en matière de sauvegarde, recommandée par les professionnels comme par les organismes de
cybersécurité :

| Chiffre | Règle | Pourquoi |
|---|---|---|
| **3** | Trois copies de vos données : l'original et deux sauvegardes | Une seule sauvegarde peut elle aussi tomber en panne |
| **2** | Sur au moins deux supports différents | Un même support peut avoir le même défaut |
| **1** | Dont une copie hors de chez vous | Un incendie, un dégât des eaux ou un cambriolage touche tout le logement |

Concrètement, pour un particulier : vos fichiers sur le PC, une copie sur un **disque externe**, et une copie dans le
**cloud** ou sur un disque rangé ailleurs (au bureau, chez un proche).

## Quoi sauvegarder ?

Inutile de tout copier. Concentrez-vous sur ce qui est **irremplaçable** :

- photos et vidéos personnelles ;
- documents administratifs, professionnels, scolaires ;
- projets créatifs, code, fichiers de travail ;
- sauvegardes de jeux qui ne sont pas synchronisées en ligne.

Windows, les logiciels et les jeux se réinstallent : ils sont secondaires, sauf si vous voulez pouvoir restaurer tout le
système d'un coup.

## Les supports

| Support | Avantages | Limites |
|---|---|---|
| **Disque dur externe** | Grande capacité pour un prix modéré | Plus lent, sensible aux chocs |
| **SSD externe** | Rapide, résistant aux chocs, compact | Plus cher au gigaoctet |
| **NAS** (serveur de stockage à domicile) | Sauvegarde automatique de plusieurs appareils, souvent avec deux disques en miroir | Plus coûteux, à configurer, reste chez vous |
| **Cloud** | Copie hors de chez vous, accessible partout | Abonnement au-delà de l'offre gratuite, dépend de la connexion |

Pour un disque externe, un port USB rapide accélère beaucoup les copies : notre guide sur
[l'USB-C et le Thunderbolt](/blog/usb-c-usb4-thunderbolt-expliques/) aide à choisir le bon câble et le bon port.

**Attention : la synchronisation n'est pas une sauvegarde.** Un service comme OneDrive, Google Drive ou iCloud Drive
reproduit vos fichiers en ligne, mais il reproduit aussi les suppressions et les fichiers chiffrés par un rançongiciel.
Il reste très utile, à condition de vérifier qu'il conserve un **historique des versions** et une corbeille, et de ne
pas en faire votre seule copie.

## Les outils intégrés

- **Sous Windows** : l'**Historique des fichiers** copie automatiquement vos dossiers personnels vers un disque externe
  et garde plusieurs versions de chaque fichier. L'application **Sauvegarde Windows** sauvegarde aussi certains
  dossiers et paramètres vers OneDrive.
- **Sous macOS** : **Time Machine** sauvegarde automatiquement tout le Mac vers un disque externe ou un NAS compatible,
  avec un historique heure par heure.
- **Sur un NAS**, les fabricants fournissent leurs propres logiciels de sauvegarde pour les PC du foyer.

L'essentiel est que la sauvegarde soit **automatique** : une sauvegarde manuelle finit toujours par être oubliée.

## Se protéger des rançongiciels

Un rançongiciel chiffre tout ce qu'il peut atteindre, y compris un disque externe branché en permanence. Pour vous en
protéger :

- **débranchez le disque de sauvegarde** une fois la copie terminée ;
- conservez une copie **hors ligne** ou dans un cloud avec historique des versions ;
- gardez votre système et votre antivirus à jour.

## Le test que presque personne ne fait

Une sauvegarde n'a de valeur que si elle peut être **restaurée**. Une ou deux fois par an, essayez de récupérer quelques
fichiers depuis chaque sauvegarde, et vérifiez qu'ils s'ouvrent. C'est aussi le moment de contrôler l'état de vos
disques, avec les méthodes de notre guide pour [vérifier l'usure de son SSD](/blog/verifier-l-usure-de-son-ssd/).

Pensez aussi à **chiffrer** les disques de sauvegarde qui quittent la maison (BitLocker sur les éditions Pro de Windows,
chiffrement intégré à Time Machine sur Mac), et à noter le mot de passe en lieu sûr.

## Ce que ça change pour vous

1. **Appliquez la règle 3-2-1** : trois copies, deux supports, une hors de chez vous.
2. **Automatisez** avec l'Historique des fichiers, Time Machine ou le logiciel de votre NAS.
3. **Testez la restauration** et gardez une copie hors ligne contre les rançongiciels.

*Informations à jour au 30 novembre 2026.*
