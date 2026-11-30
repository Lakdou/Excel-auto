---
title: "Monter son PC soi-même : les étapes dans le bon ordre"
description: "Processeur, mémoire, SSD, ventirad, alimentation, carte graphique, câblage et premier démarrage : la méthode pour assembler un PC sans stress, avec les pièges classiques à éviter et ce qu'il faut faire une fois Windows installé."
pubDate: 2026-11-30T15:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Montage PC", "Guide"]
---

Monter son PC soi-même, c'est moins compliqué qu'il n'y paraît : les composants sont conçus pour ne s'installer que dans
le bon sens, et un tournevis cruciforme suffit presque toujours. Comptez une à trois heures pour un premier montage.
Voici les étapes dans l'ordre qui facilite le travail, avec les erreurs les plus courantes à éviter.

## Avant de commencer

- **Vérifiez la compatibilité** de vos pièces : socket du processeur et de la carte mère, type de mémoire, taille de la
  carte graphique et du ventirad par rapport au boîtier. Notre guide pour
  [choisir sa carte mère](/blog/choisir-sa-carte-mere/) détaille ces points.
- **Travaillez sur une table dégagée**, bien éclairée, sur une surface non textile (évitez la moquette).
- **Déchargez l'électricité statique** en touchant une surface métallique reliée à la terre avant de manipuler les
  composants, et tenez-les par les bords.
- **Gardez le manuel de la carte mère à portée de main** : il indique l'emplacement de chaque connecteur.

## Étape 1 : préparer la carte mère hors du boîtier

Posez la carte mère sur sa boîte en carton. Il est bien plus facile d'y installer certains composants avant de la
visser dans le boîtier.

1. **Le processeur** : soulevez le levier du socket, alignez le petit triangle doré du processeur avec le repère du
   socket, posez-le **sans forcer**, puis rabattez le levier. Ne touchez ni les contacts du processeur ni ceux du socket.
2. **La mémoire** : installez les barrettes dans les emplacements indiqués par le manuel pour le dual channel, en
   appuyant fermement jusqu'au clic des loquets.
3. **Le SSD M.2** : retirez le radiateur s'il y en a un, insérez le SSD en biais dans son emplacement, rabattez-le et
   fixez-le. Pensez à retirer le film protecteur du pad thermique du radiateur.
4. **Le ventirad** : si la pâte thermique n'est pas déjà appliquée, déposez une petite noisette au centre du processeur,
   puis fixez le ventirad en serrant les vis en croix, progressivement. Branchez son ventilateur sur la prise marquée
   CPU_FAN.

## Étape 2 : préparer le boîtier

- **Installez le cache arrière** de la carte mère (la plaque métallique des ports), s'il n'est pas déjà intégré à la
  carte.
- **Vérifiez les entretoises** : ces petites vis surélevées doivent correspondre aux trous de votre carte mère. Une
  entretoise mal placée peut provoquer un court-circuit.
- **Installez l'alimentation**, ventilateur orienté vers une entrée d'air si le boîtier a une grille en dessous.

## Étape 3 : installer la carte mère et la carte graphique

1. **Posez la carte mère** dans le boîtier, alignez-la sur le cache arrière et vissez-la sans serrer exagérément.
2. **Installez la carte graphique** dans le port PCIe le plus proche du processeur : retirez les caches correspondants
   à l'arrière du boîtier, insérez la carte jusqu'au clic, puis vissez-la au boîtier. Utilisez le support anti-affaissement
   s'il est fourni.

## Étape 4 : le câblage

C'est l'étape la plus longue. Branchez, en vous aidant du manuel :

- **Le câble 24 broches** de l'alimentation sur la carte mère, et le ou les câbles **8 broches du processeur**, généralement en haut
  à gauche de la carte ;
- **L'alimentation de la carte graphique** : câbles PCIe ou connecteur 12V-2x6, **enfoncé jusqu'au bout** ;
- **Les connecteurs de façade** : bouton d'allumage, voyants, ports USB et audio. Ce sont les petits câbles les plus
  délicats : le manuel indique leur ordre exact ;
- **Les ventilateurs** du boîtier sur les prises SYS_FAN ou CHA_FAN.

Faites passer les câbles derrière le support de carte mère : le flux d'air sera meilleur et le montage plus propre.

## Étape 5 : le premier démarrage

Branchez l'écran **sur la carte graphique**, pas sur la carte mère, puis allumez. Le premier démarrage peut être long,
surtout avec de la DDR5 : la carte mère « entraîne » la mémoire. Patientez quelques minutes.

Si rien ne s'affiche, vérifiez dans l'ordre : l'interrupteur de l'alimentation, le câble 8 broches du processeur, la
bonne insertion des barrettes et de la carte graphique, puis les voyants de diagnostic de la carte mère.

## Étape 6 : les réglages et Windows

1. **Entrez dans le BIOS** (souvent touche Suppr ou F2 au démarrage) : vérifiez que le processeur, la mémoire et le SSD
   sont bien reconnus, puis **activez le profil XMP ou EXPO**, comme expliqué dans notre guide sur
   [le dual channel et l'XMP](/blog/ram-dual-channel-xmp-expo/).
2. **Installez Windows** depuis une clé USB préparée avec l'outil officiel de Microsoft.
3. **Installez les pilotes** : d'abord ceux de la carte mère (chipset, réseau), puis le pilote de la carte graphique
   depuis le site de son fabricant.
4. **Surveillez les températures** au premier jeu ou test un peu exigeant, pour vérifier que le refroidissement fait
   son travail.

## Ce que ça change pour vous

1. **Processeur, mémoire, SSD et ventirad sur la carte mère avant de la mettre dans le boîtier** : c'est plus simple.
2. **Le manuel de la carte mère est votre meilleur allié**, surtout pour les connecteurs de façade.
3. **Après le premier démarrage** : BIOS, profil XMP ou EXPO, Windows, pilotes, puis contrôle des températures.

*Informations à jour au 30 novembre 2026.*
