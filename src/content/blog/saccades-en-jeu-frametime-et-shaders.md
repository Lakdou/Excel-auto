---
title: "Saccades en jeu : comprendre le frametime et corriger les à-coups"
description: "Un jeu peut afficher 100 images par seconde et pourtant saccader. Frametime, 1 % low, compilation des shaders, mémoire vidéo saturée : d'où viennent les à-coups, et comment les réduire."
pubDate: 2026-11-28T16:50:00Z
category: gaming
kind: guide
icon: gamepad
tags: ["Gaming", "Performances", "Guide"]
---

Le compteur affiche une centaine d'images par seconde, et pourtant le jeu donne des à-coups : l'image se fige une
fraction de seconde, puis repart. Ces **saccades** (*stuttering*, en anglais) n'ont souvent rien à voir avec la
puissance moyenne de votre PC. Pour les comprendre, il faut regarder un autre chiffre que les images par seconde :
le **frametime**.

## Le frametime, ce que les FPS ne montrent pas

Le frametime est le temps nécessaire pour calculer **chaque image**, en millisecondes. Les images par seconde
sont une moyenne : elles peuvent masquer quelques images très lentes.

| Images par seconde | Frametime moyen correspondant |
|---|---|
| 30 | 33,3 ms |
| 60 | 16,7 ms |
| 120 | 8,3 ms |

Imaginez un jeu qui produit 99 images en 8 ms, puis une image en 100 ms : la moyenne reste élevée, mais cette
image de 100 ms se voit comme un accroc net. C'est pourquoi les tests sérieux indiquent aussi le **« 1 % low »**,
la performance des 1 % d'images les plus lentes. Plus il est proche de la moyenne, plus le jeu est fluide.

Pour voir ce qui se passe, affichez un **graphique de frametime** en jeu : les surcouches de MSI Afterburner (avec
RivaTuner Statistics Server), de l'application NVIDIA ou du logiciel AMD Adrenalin le proposent. Une courbe plate
signifie un jeu fluide ; des pics réguliers trahissent des saccades.

## Cause n°1 : la compilation des shaders

Les **shaders** sont de petits programmes qui calculent l'éclairage, les matériaux ou les effets. Avec les
interfaces graphiques modernes (DirectX 12, Vulkan), ils doivent souvent être compilés pour votre carte
graphique. Si le jeu le fait **au moment où un effet apparaît pour la première fois**, l'image se fige le temps
de la compilation.

Les bons réflexes :

- **laissez le jeu précompiler ses shaders** au premier lancement, même si l'écran de chargement est long : c'est
  du temps gagné ensuite ;
- attendez-vous à une nouvelle compilation **après une mise à jour du pilote ou du jeu** : c'est normal ;
- vérifiez que le **cache de shaders** du pilote n'est pas désactivé ou trop petit, dans le panneau de
  configuration de votre carte graphique.

Bonne nouvelle : ces saccades diminuent généralement à mesure que vous jouez, une fois les shaders en cache.

## Cause n°2 : la mémoire vidéo saturée

Quand les textures dépassent la **mémoire vidéo** (VRAM) de la carte graphique, celle-ci doit aller chercher des
données dans la mémoire du PC, bien plus lente. Résultat : des saccades, même avec une bonne moyenne d'images par
seconde. La solution : baisser la **qualité des textures** d'un cran, comme expliqué dans nos
[réglages graphiques expliqués](/blog/reglages-graphiques-expliques/).

## Cause n°3 : le chargement du monde

Dans les grands mondes ouverts, le jeu charge en permanence de nouvelles zones pendant que vous avancez. Si le
stockage ou le processeur ne suivent pas, de petits accrocs apparaissent lors des déplacements rapides. Installer
le jeu sur un **SSD** plutôt que sur un disque dur change souvent la donne (voir notre guide pour
[choisir son SSD](/blog/choisir-son-ssd-pour-jouer/)).

## Les autres réglages qui aident

| Réglage | Effet |
|---|---|
| **Limiter les images par seconde** juste sous le maximum atteint | Un frametime plus régulier, donc une sensation plus fluide |
| **FreeSync ou G-Sync** | Absorbe les petites variations sans déchirure de l'image |
| **Fermer les logiciels en arrière-plan** | Libère le processeur (navigateur, enregistrement vidéo, mises à jour) |
| **Mode d'alimentation performances** sur un PC portable | Évite que le processeur réduise sa fréquence |
| **Pilotes graphiques à jour** | Apportent souvent des optimisations pour les nouveaux jeux |

Un limiteur d'images est particulièrement efficace : un jeu qui tourne à 60 images par seconde parfaitement
régulières paraît plus fluide qu'un jeu qui oscille entre 70 et 110.

## Ce que ça change pour vous

1. **Regardez le frametime et le 1 % low**, pas seulement la moyenne d'images par seconde.
2. **Laissez les shaders se compiler** au premier lancement, et ne vous inquiétez pas d'une nouvelle compilation
   après une mise à jour.
3. **Textures, SSD, limiteur d'images** : trois leviers simples contre la plupart des saccades.

*Informations à jour au 28 novembre 2026.*
