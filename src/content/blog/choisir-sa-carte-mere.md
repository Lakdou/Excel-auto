---
title: "Choisir sa carte mère : socket, chipset, format et connectique"
description: "La carte mère relie tous les composants du PC et fixe ses possibilités d'évolution. Socket, chipset, format ATX ou mini-ITX, alimentation du processeur, emplacements M.2, ports et réseau : les critères pour bien la choisir."
pubDate: 2026-11-30T03:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Carte mère", "Guide"]
---

La carte mère ne rend pas un PC plus rapide à elle seule, mais elle décide de **ce que vous pourrez y brancher**, aujourd'hui
et dans quelques années : quel processeur, combien de SSD, quel réseau, quelles évolutions. Une carte mal choisie peut
bloquer une mise à niveau, ou vous faire payer des fonctions inutiles. Voici les critères à vérifier, dans l'ordre.

## 1. Le socket : la compatibilité avec le processeur

Le **socket** est l'emplacement où s'installe le processeur. Il doit correspondre exactement à celui de votre modèle :
un processeur AMD ne s'installe pas sur une carte Intel, et deux générations d'une même marque n'utilisent pas
forcément le même socket.

C'est aussi un critère d'**évolution** : AMD a l'habitude de conserver un même socket pendant plusieurs générations,
comme l'AM4 puis l'AM5, ce qui permet de changer de processeur sans changer de carte mère. Renseignez-vous sur la durée
de vie prévue de la plateforme avant d'acheter. Pour choisir le processeur lui-même, voyez notre guide pour
[choisir son processeur](/blog/choisir-son-processeur/).

## 2. Le chipset : les fonctions disponibles

Le **chipset** détermine une partie des possibilités de la carte : nombre de ports, lignes PCIe disponibles,
overclocking. Chaque fabricant décline plusieurs gammes :

| Gamme | AMD | Intel |
|---|---|---|
| **Entrée de gamme** | Série A | Série H (selon les générations) |
| **Milieu de gamme** | Série B | Série B |
| **Haut de gamme** | Série X | Série Z |

Deux points à retenir :

- **Pour overclocker un processeur Intel**, il faut en général une carte à chipset Z et un processeur dont la référence
  se termine par K. Chez AMD, les chipsets B et X le permettent, les modèles A sont plus limités.
- **Pour la plupart des joueurs**, une carte de milieu de gamme suffit largement : le haut de gamme ajoute surtout de la
  connectique et des fonctions avancées.

## 3. Le format : la taille de la carte

| Format | Dimensions | Pour qui |
|---|---|---|
| **ATX** | 30,5 × 24,4 cm | Le standard : le plus d'emplacements et de ports |
| **Micro-ATX** | 24,4 × 24,4 cm | Un bon compromis, souvent moins cher |
| **Mini-ITX** | 17 × 17 cm | Les PC compacts, avec un seul emplacement pour la carte graphique |

Le format doit être accepté par votre **boîtier** : un boîtier ATX accueille généralement aussi les cartes plus petites,
l'inverse n'est pas vrai. Les cartes mini-ITX n'ont souvent que deux emplacements de mémoire.

## 4. L'alimentation du processeur (VRM)

Les **VRM** sont les circuits qui alimentent le processeur en électricité. Sur une carte d'entrée de gamme, ils peuvent
chauffer et limiter les performances d'un processeur haut de gamme, qui réduit alors sa fréquence. Si vous visez un
processeur à beaucoup de cœurs, privilégiez une carte réputée pour ses VRM, avec de bons **radiateurs** : les tests
indépendants les évaluent souvent.

## 5. Le stockage et l'extension

- **Les emplacements M.2** pour SSD NVMe : combien, et dans quelle génération PCIe (4.0, 5.0). Deux emplacements sont un
  minimum confortable.
- **Les ports SATA**, utiles pour d'anciens SSD ou des disques durs.
- **Le port PCIe principal** pour la carte graphique, et sa génération.
- **Les emplacements de mémoire** : quatre sur la plupart des cartes ATX, deux sur beaucoup de cartes mini-ITX. Le type
  de mémoire (DDR4 ou DDR5) dépend de la carte, pas seulement du processeur.

Attention : sur certaines cartes, utiliser un emplacement M.2 désactive des ports SATA ou réduit la vitesse d'un autre
emplacement. Le manuel, disponible sur le site du fabricant, l'indique.

## 6. La connectique et le réseau

Vérifiez à l'arrière de la carte et sur la fiche technique :

- **les ports USB** : leur nombre, et la présence d'USB-C rapide ;
- **le réseau** : port Ethernet (souvent 2,5 Gbit/s sur les cartes récentes), et **Wi-Fi intégré** si le PC n'est pas
  câblé ;
- **les connecteurs internes** : prises pour les ventilateurs, USB-C en façade du boîtier, éclairage.

## 7. Les petits plus qui sauvent la mise

- **Le bouton de mise à jour du BIOS sans processeur** (souvent appelé *BIOS Flashback*) : il permet de mettre à jour la
  carte avant même d'installer un processeur plus récent qu'elle. Utile, car une carte en stock depuis longtemps peut
  avoir besoin d'une [mise à jour du BIOS](/blog/mettre-a-jour-son-bios/) pour reconnaître un nouveau processeur.
- **Un afficheur de codes d'erreur** ou des voyants de diagnostic, précieux quand le PC ne démarre pas.
- **Des radiateurs sur les SSD M.2**, pour les modèles rapides qui chauffent.

## Ce que ça change pour vous

1. **Socket et chipset d'abord** : ils fixent la compatibilité avec le processeur et les fonctions disponibles.
2. **Le format selon le boîtier**, et le nombre d'emplacements M.2 et de ports selon vos besoins réels.
3. **Inutile de viser le haut de gamme** pour jouer : une bonne carte de milieu de gamme suffit dans la plupart des cas.

*Informations à jour au 30 novembre 2026.*
