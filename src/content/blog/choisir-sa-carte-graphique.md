---
title: "Choisir sa carte graphique : VRAM, définition, alimentation, ce qui compte vraiment"
description: "Mémoire vidéo, définition d'écran visée, technologies d'upscaling, consommation, connecteurs et dimensions : comment lire la fiche d'une carte graphique et choisir celle qui correspond à votre usage, sans mauvaise surprise au montage."
pubDate: 2026-11-29T23:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Carte graphique", "Guide"]
---

Dans un PC de jeu, la carte graphique (GPU) est la pièce qui compte le plus pour les performances, et souvent la plus
chère. Avec la pénurie de mémoire qui tire les prix vers le haut, mieux vaut ne pas se tromper. Les fiches techniques
sont pourtant remplies de chiffres difficiles à comparer. Voici les critères qui comptent vraiment, et ceux qui
évitent les mauvaises surprises au montage.

## 1. Partir de son écran et de ses jeux

La première question n'est pas « quelle carte ? » mais « **pour quel écran ?** ». Plus la définition et la fréquence de
l'écran sont élevées, plus la carte doit être puissante :

| Écran | Besoin |
|---|---|
| **1080p, 60 Hz** | Une carte d'entrée ou de milieu de gamme suffit pour la plupart des jeux |
| **1080p à haute fréquence** (144 Hz et plus), jeux compétitifs | Milieu de gamme, avec un processeur solide |
| **1440p** | Milieu de gamme supérieur : c'est la définition la plus équilibrée aujourd'hui |
| **4K** | Haut de gamme, souvent avec l'aide de l'upscaling |

Pour bien choisir l'écran lui-même, voyez notre guide pour
[choisir son écran gamer](/blog/choisir-son-ecran-gamer/). Ensuite, **comparez les cartes sur des tests de
performances indépendants**, dans les jeux qui vous intéressent et à votre définition. Le nom du modèle et les
fréquences affichées ne suffisent pas à comparer deux marques ou deux générations.

## 2. La mémoire vidéo (VRAM)

La **VRAM** est la mémoire propre à la carte graphique. Elle stocke les textures et les données dont le GPU a besoin en
permanence. Quand elle est pleine, les performances s'effondrent : saccades, textures floues, voire plantages.

Les jeux récents en demandent de plus en plus, surtout en haute définition et avec des textures en qualité maximale.
En ordre de grandeur :

- **8 Go** devient juste dans de nombreux jeux récents, même en 1080p avec des textures élevées ;
- **12 Go** est un minimum confortable pour le 1440p ;
- **16 Go et plus** sont recommandés pour la 4K et pour garder la carte plusieurs années.

La VRAM sert aussi à l'IA : pour faire tourner des modèles en local, c'est souvent le critère numéro un.

## 3. Les technologies d'upscaling

Les trois grands fabricants proposent des technologies qui calculent l'image dans une définition plus basse, puis
l'agrandissent intelligemment : **DLSS** chez Nvidia, **FSR** chez AMD, **XeSS** chez Intel. Elles permettent de gagner
beaucoup d'images par seconde avec une perte de qualité souvent faible. Certaines versions ne fonctionnent que sur les
cartes récentes d'une marque : vérifiez la compatibilité. Notre guide des
[réglages graphiques](/blog/reglages-graphiques-expliques/) détaille leur fonctionnement.

## 4. La consommation et l'alimentation

Chaque carte indique une **consommation typique** et une **puissance d'alimentation recommandée** pour l'ensemble du
PC. Vérifiez :

- que votre **alimentation est assez puissante**, avec de la marge ;
- qu'elle dispose des **bons connecteurs** : prises PCIe à 8 broches, ou connecteur **12V-2x6** (successeur du 12VHPWR)
  sur de nombreuses cartes récentes. Un adaptateur est parfois fourni, mais un câble natif est préférable ;
- avec le connecteur 12V-2x6, que la prise est **enfoncée jusqu'au bout**, sans câble trop plié juste à la sortie.

Une carte très gourmande dégage aussi beaucoup de chaleur : prévoyez un boîtier bien ventilé.

## 5. Les dimensions : la vérification oubliée

Les cartes haut de gamme peuvent être très longues et très épaisses. Avant d'acheter, comparez :

- **la longueur** de la carte avec l'espace maximal indiqué par le fabricant du boîtier ;
- **l'épaisseur**, exprimée en nombre d'emplacements (2, 2,5, 3…), qui peut masquer d'autres ports de la carte mère ;
- **le poids** : une carte lourde peut s'affaisser avec le temps. Un support, souvent fourni, évite de forcer sur le
  port PCIe.

## 6. Les détails qui comptent selon les usages

- **Le port PCIe** : certaines cartes d'entrée de gamme n'utilisent que 8 lignes PCIe au lieu de 16. Sur une carte mère
  ancienne en PCIe 3.0, elles peuvent perdre des performances. Vérifiez la génération PCIe de votre carte mère.
- **Les sorties vidéo** : HDMI 2.1 pour une télé 4K à 120 Hz, DisplayPort pour la plupart des écrans PC à haute
  fréquence.
- **L'encodeur vidéo** : pour diffuser ou enregistrer vos parties, un encodeur matériel récent, avec prise en charge de
  l'AV1, offre une meilleure qualité à débit égal.
- **Les pilotes** : les trois fabricants publient des pilotes réguliers. Installez-les depuis leurs sites officiels.

## Ce que ça change pour vous

1. **Choisissez d'abord selon votre écran** et comparez les cartes sur des tests indépendants, pas sur leur nom.
2. **Ne négligez pas la VRAM** : c'est ce qui permettra à la carte de bien vieillir.
3. **Vérifiez alimentation, connecteurs et dimensions** avant d'acheter, pour éviter les mauvaises surprises au
   montage.

*Informations à jour au 29 novembre 2026.*
