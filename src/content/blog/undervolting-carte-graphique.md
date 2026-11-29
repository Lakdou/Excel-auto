---
title: "Undervolting : une carte graphique plus fraîche et plus silencieuse"
description: "Baisser la tension de sa carte graphique réduit la chaleur, le bruit et la consommation, souvent sans perte de performances. Le principe, la méthode pas à pas pour NVIDIA et AMD, et comment tester la stabilité."
pubDate: 2026-11-29T04:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Carte graphique", "Guide"]
---

Une carte graphique qui chauffe et souffle comme un sèche-cheveux n'est pas une fatalité. L'**undervolting**
(sous-voltage, en français) consiste à faire fonctionner la puce avec une **tension un peu plus basse** que celle
prévue d'usine. Résultat fréquent : moins de chaleur, moins de bruit, une facture d'électricité allégée… et des
performances identiques, parfois même meilleures. Voici comment procéder sans risque.

## Pourquoi ça marche

Les fabricants règlent leurs cartes avec une **marge de sécurité** : la tension appliquée doit convenir à toutes les
puces produites, y compris les moins bonnes. La vôtre peut très souvent tenir la même fréquence avec un peu moins
de tension.

Or la consommation électrique augmente fortement avec la tension. Moins de tension, c'est donc moins de chaleur à
évacuer. Et comme les cartes modernes réduisent automatiquement leur fréquence quand elles atteignent leurs limites
de température ou de puissance, une carte plus fraîche peut **maintenir ses fréquences plus longtemps**.

| | Réglage d'usine | Après undervolting réussi |
|---|---|---|
| Température | Élevée en pleine charge | Plus basse |
| Bruit des ventilateurs | Fort | Réduit |
| Consommation | Maximale | Réduite |
| Performances en jeu | Référence | Souvent identiques |

## Est-ce dangereux ?

Non, c'est même l'inverse de l'overclocking : on **réduit** la contrainte sur la puce. Le pire qui puisse arriver
avec un réglage trop agressif est un **plantage** du jeu ou du pilote. Il suffit alors de redémarrer : tant que vous
n'avez pas demandé à appliquer le réglage au démarrage de Windows, la carte retrouve ses paramètres d'origine.

Sur les PC portables, ces réglages sont souvent verrouillés par le fabricant.

## La méthode simple : limiter la puissance

Avant même de toucher à la tension, il existe un réglage plus simple : **réduire la limite de puissance**. Dans un
logiciel comme MSI Afterburner, faites glisser le curseur « Power Limit » sous les 100 %. La carte consomme et chauffe
moins, au prix d'une légère baisse de performances, généralement modeste pour une baisse de consommation bien plus
nette. C'est sans risque et réversible en un clic.

## Undervolting sur une carte NVIDIA

L'outil le plus utilisé est **MSI Afterburner**, gratuit et compatible avec la plupart des marques de cartes :

1. Ouvrez l'**éditeur de courbe** (raccourci **Ctrl + F**) : il affiche la fréquence de la puce en fonction de la
   tension.
2. Repérez la fréquence que votre carte atteint habituellement en jeu, puis choisissez une **tension plus basse**
   sur l'axe horizontal.
3. Remontez le point correspondant à cette tension jusqu'à la fréquence visée, puis **aplatissez la courbe** à
   droite de ce point, pour que la carte ne monte jamais au-delà.
4. Appliquez, puis testez (voir plus bas).

## Undervolting sur une carte AMD

Le logiciel **AMD Adrenalin**, installé avec le pilote, intègre tout le nécessaire :

1. Ouvrez l'onglet **Performances**, puis **Réglage** (*Tuning*).
2. Le plus simple : choisissez le préréglage **« Undervolt GPU »** proposé par AMD.
3. Pour aller plus loin, passez en réglage manuel et **baissez progressivement la tension** maximale, par petits
   paliers.

## Tester la stabilité : l'étape indispensable

Un undervolting n'est réussi que s'il est **stable**. Après chaque modification :

1. Lancez un **test de charge graphique** (un benchmark comme 3DMark ou Unigine, par exemple) pendant 15 à
   30 minutes.
2. Jouez ensuite à vos jeux les plus exigeants, sur une session normale.
3. Surveillez les signes d'instabilité : **plantage**, écran noir, artefacts colorés, ou jeu qui se ferme.
4. En cas de problème, **remontez légèrement la tension** (ou baissez un peu la fréquence) et recommencez.

Procédez par petits paliers : mieux vaut un gain modeste et parfaitement stable qu'un réglage agressif qui plante au
milieu d'une partie. Notez vos réglages au fur et à mesure.

Pour vérifier le résultat, comparez la température, la consommation et la fréquence avant et après, avec les outils
présentés dans notre guide pour [refroidir son PC](/blog/refroidir-son-pc-temperatures-et-ventilation/).

## Ce que ça change pour vous

1. **Moins de chaleur, moins de bruit, moins de watts** : l'undervolting est l'un des réglages les plus rentables pour
   une carte graphique récente.
2. **Sans danger** : au pire, un plantage, et la carte revient à ses réglages d'origine au redémarrage.
3. **Testez sérieusement** chaque palier. Et si votre alimentation est juste, ce réglage lui laisse aussi plus de
   marge : voyez notre guide pour [choisir son alimentation](/blog/choisir-son-alimentation-pc/).

*Informations à jour au 29 novembre 2026.*
