---
title: "USB-C, USB 3.2, USB4, Thunderbolt : s'y retrouver enfin"
description: "Un port USB-C ne garantit ni la vitesse ni la charge rapide. Les normes USB expliquées simplement, la différence avec Thunderbolt, le rôle du câble, et le bon format pour un disque externe."
pubDate: 2026-11-29T11:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "USB", "Guide"]
---

Deux câbles USB-C identiques en apparence peuvent offrir des performances radicalement différentes : l'un transfère
des fichiers à toute allure et alimente un écran, l'autre recharge à peine un téléphone. La raison est simple : **USB-C
désigne la forme de la prise, pas ce qu'elle sait faire**. Voici comment lire les normes, choisir le bon câble et éviter
les mauvaises surprises.

## La prise et la norme : deux choses différentes

- **USB-C** est un **connecteur** : réversible, compact, présent sur la plupart des appareils récents.
- **USB 2.0, USB 3.2, USB4 ou Thunderbolt** sont des **normes** : elles définissent la vitesse et les fonctions.

Un port USB-C peut donc fonctionner en USB 2.0 (lent) comme en Thunderbolt (très rapide). Seule la fiche technique de
l'appareil le dit.

## Les vitesses, norme par norme

| Norme | Nom commercial récent | Débit maximal |
|---|---|---|
| USB 2.0 | — | 480 Mbit/s |
| USB 3.2 Gen 1 (anciennement USB 3.0) | USB 5 Gbit/s | 5 Gbit/s |
| USB 3.2 Gen 2 | USB 10 Gbit/s | 10 Gbit/s |
| USB 3.2 Gen 2x2 | USB 20 Gbit/s | 20 Gbit/s |
| USB4 | USB 20 Gbit/s ou USB 40 Gbit/s | 20 ou 40 Gbit/s |
| USB4 version 2.0 | USB 80 Gbit/s | 80 Gbit/s |
| Thunderbolt 3 et 4 | — | 40 Gbit/s |
| Thunderbolt 5 | — | 80 Gbit/s (jusqu'à 120 dans certains cas) |

Face à des noms techniques devenus illisibles, l'organisme qui gère la norme USB encourage désormais à afficher
simplement la vitesse sur l'emballage : « USB 10 Gbit/s », « USB 40 Gbit/s »… C'est le repère le plus fiable.

## Thunderbolt : la version « tout-en-un »

Thunderbolt, développé par Intel, utilise aussi la prise USB-C. Ses versions récentes garantissent un ensemble de
fonctions minimales, là où l'USB laisse plus de choix aux fabricants : débit élevé, prise en charge des écrans externes,
recharge de l'ordinateur et branchement de stations d'accueil. L'USB4 repose d'ailleurs sur la technologie Thunderbolt 3.

Repérez le petit **logo en forme d'éclair** à côté du port : c'est le signe d'un port Thunderbolt.

## Le câble compte autant que le port

C'est le piège le plus fréquent : le débit et la puissance de charge sont limités par le **maillon le plus faible**.
Un câble USB-C fourni avec un téléphone est souvent un câble **USB 2.0**, parfait pour recharger, mais lent pour copier
des fichiers.

Pour la **recharge**, la norme **USB Power Delivery** permet de délivrer jusqu'à 100 watts, et jusqu'à 240 watts avec sa
version la plus récente, à condition que le chargeur, le câble et l'appareil le prennent tous en charge. Les câbles
capables de transporter plus de 60 watts intègrent une petite puce d'identification.

Le bon réflexe : achetez des câbles qui affichent clairement leur **débit** et leur **puissance** (par exemple
« 40 Gbit/s, 240 W »), et gardez de côté ceux qui ne disent rien.

## Brancher un écran en USB-C

Un port USB-C peut transmettre l'image (on parle de mode « DisplayPort Alternate Mode »), mais ce n'est **pas
systématique**. Vérifiez la fiche technique de l'ordinateur, ou cherchez le logo DisplayPort ou Thunderbolt à côté du
port. Pour l'écran de jeu lui-même, notre guide pour [choisir son écran gamer](/blog/choisir-son-ecran-gamer/) détaille
les connectiques à privilégier.

## Bien formater un disque externe

Un SSD externe rapide ne sert à rien s'il est mal formaté. Le système de fichiers détermine avec quels appareils il est
compatible :

| Format | Compatible avec | À savoir |
|---|---|---|
| **exFAT** | Windows, macOS, Linux, la plupart des consoles et téléviseurs | Le meilleur choix pour un disque partagé entre appareils |
| **NTFS** | Windows (lecture seule par défaut sur macOS) | Idéal pour un disque utilisé uniquement sous Windows |
| **APFS** | macOS | Le format natif des Mac récents |
| **FAT32** | Presque tout | Limité à des fichiers de **4 Go maximum** |

Et pour savoir quel type de SSD acheter, interne ou externe, notre guide
[NVMe ou SATA, PCIe 4.0 ou 5.0](/blog/choisir-son-ssd-pour-jouer/) vous aide à faire le tri.

## Ce que ça change pour vous

1. **USB-C n'est qu'une prise** : regardez la vitesse (« USB 10 Gbit/s », « 40 Gbit/s ») et les logos à côté du port.
2. **Le câble limite tout** : un câble de recharge basique bride le débit d'un SSD rapide.
3. **exFAT pour un disque partagé**, NTFS ou APFS pour un seul système, et oubliez le FAT32 pour les gros fichiers.

*Informations à jour au 29 novembre 2026.*
