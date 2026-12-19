---
title: "Tester son PC : benchmarks et stress tests pour vérifier performances et stabilité"
description: "PC tout juste monté, profil XMP activé, undervolting ou plantages mystérieux : voici quels logiciels gratuits utiliser pour tester processeur, mémoire, carte graphique et SSD, et comment interpréter les résultats sans prendre de risque."
pubDate: 2026-12-19T09:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Benchmark", "Stress test", "PC", "Guide"]
---

Votre PC vient d'être monté, vous avez activé le profil XMP de la mémoire, ou il plante sans raison en plein jeu ?
Avant de chercher bien loin, il faut **tester**. Deux familles d'outils existent : les **benchmarks**, qui mesurent les
performances pour les comparer à des machines équivalentes, et les **stress tests**, qui poussent un composant à fond
pendant longtemps pour vérifier qu'il reste **stable** et bien refroidi. Voici une méthode simple, composant par
composant, avec des logiciels gratuits ou disposant d'une version gratuite.

## Étape 0 : surveiller avant de tester

Ne lancez jamais un stress test « à l'aveugle ». Ouvrez d'abord un logiciel de surveillance comme
[HWiNFO](https://www.hwinfo.com/) en mode capteurs : il affiche en temps réel la température, la fréquence et la
consommation de chaque composant, ainsi que les valeurs maximales atteintes.

Gardez un œil sur la **température du processeur et de la carte graphique**. Les composants modernes se protègent
seuls en réduisant leur fréquence s'ils chauffent trop (c'est le *throttling*), mais un PC qui atteint ses limites en
quelques secondes a un problème de refroidissement. Notre guide pour [refroidir son PC](/blog/refroidir-son-pc-temperatures-et-ventilation/)
détaille les températures normales et les solutions.

## Les outils, composant par composant

| Composant | Benchmark (performances) | Stress test (stabilité) |
|---|---|---|
| **Processeur** | [Cinebench](https://www.maxon.net/cinebench) | [OCCT](https://www.ocbase.com/), Prime95 |
| **Mémoire vive** | — | [MemTest86](https://www.memtest86.com/), diagnostic mémoire Windows |
| **Carte graphique** | [3DMark](https://benchmarks.ul.com/3dmark), Unigine Superposition | OCCT, boucle de benchmark, vos jeux |
| **SSD** | [CrystalDiskMark](https://crystalmark.info/) | — (surveillez plutôt sa santé) |

### Processeur

**Cinebench** fait calculer une image 3D par le processeur et donne un score, en mono-cœur et en multi-cœur. Comparez
votre résultat à ceux publiés dans les tests du même modèle : un score nettement plus bas signale souvent un
refroidissement insuffisant, un réglage d'alimentation trop économe ou un BIOS mal configuré.

Pour la stabilité, **OCCT** propose des tests du processeur avec détection automatique des erreurs de calcul. **Prime95**
est un classique très exigeant, qui fait chauffer le processeur plus que n'importe quel usage réel : utile pour valider
un overclocking, mais pas indispensable pour un PC réglé d'usine.

### Mémoire vive

La RAM est souvent la coupable des plantages aléatoires, surtout après l'activation d'un profil XMP ou EXPO.
**MemTest86** se lance depuis une clé USB, en dehors de Windows, et teste chaque cellule de la mémoire. Une seule erreur
suffit à prouver un problème. Sans clé, le **diagnostic de mémoire Windows** (tapez `mdsched` dans le menu Démarrer)
offre un premier contrôle. Pour comprendre ces profils, voyez notre article sur le
[dual channel et les profils XMP/EXPO](/blog/ram-dual-channel-xmp-expo/).

### Carte graphique

**3DMark** (dont la version de démonstration gratuite propose plusieurs tests) et **Unigine Superposition** donnent un
score comparable à celui d'autres configurations. Pour la stabilité, lancez un test en boucle pendant une vingtaine de
minutes, ou simplement **vos jeux les plus gourmands** : un jeu réel reste le meilleur révélateur. Évitez de laisser
tourner pendant des heures les tests dits « extrêmes », qui sollicitent la carte bien au-delà d'un usage normal.

### SSD

**CrystalDiskMark** mesure les débits en lecture et en écriture, séquentiels (gros fichiers) et aléatoires (petits
fichiers). Comparez-les aux caractéristiques annoncées : un SSD NVMe qui plafonne bien en dessous est peut-être branché
sur un port M.2 plus lent. Pour la santé du disque, utilisez plutôt CrystalDiskInfo.

## Combien de temps tester ?

- **Vérifier les températures** : 15 à 30 minutes de charge suffisent pour que le refroidissement atteigne son régime
  stable.
- **Valider un PC neuf ou un profil XMP** : au moins une passe complète de MemTest86, puis une heure de stress test
  processeur.
- **Valider un overclocking ou un undervolting** : plusieurs heures, et surtout quelques jours d'usage normal. Certaines
  instabilités n'apparaissent que dans des situations précises.

## Repérer une instabilité

Un test réussi ne se résume pas à « le PC n'a pas planté ». Méfiez-vous de :

- **erreurs signalées** par OCCT ou MemTest86, même une seule ;
- **erreurs WHEA**, visibles dans HWiNFO ou l'Observateur d'événements de Windows : ce sont des erreurs matérielles
  corrigées, souvent le signe d'un réglage trop agressif ;
- **plantages, écrans noirs ou redémarrages** pendant le test ;
- **fréquences qui s'effondrent** alors que la température est au maximum.

En cas de problème, revenez aux réglages d'usine (désactivez XMP, l'overclocking ou l'undervolting), puis réactivez-les
un par un pour trouver le coupable.

## Ce que ça change pour vous

1. **Testez dès le montage** : une passe de MemTest86 et un stress test processeur permettent de repérer un composant
   défectueux pendant qu'il est encore facile de le renvoyer.
2. **Surveillez toujours les températures** : un stress test ne doit jamais tourner sans logiciel de surveillance
   ouvert. Arrêtez-le si une température s'envole anormalement.
3. **Comparez avec prudence** : les scores varient selon le refroidissement, le BIOS et la version du logiciel.
   Cherchez des tests réalisés dans des conditions proches des vôtres.

*Informations à jour au 19 décembre 2026.*
