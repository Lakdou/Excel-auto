---
title: "Protéger son PC des coupures et surtensions : parafoudre ou onduleur ?"
description: "Une coupure de courant fait perdre votre travail, un orage peut griller une carte mère. Multiprise parafoudre, onduleur off-line, line-interactive ou on-line : ce guide explique ce qui protège vraiment votre PC et comment bien choisir."
pubDate: 2026-12-19T01:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Onduleur", "Électricité", "PC", "Guide"]
---

Une micro-coupure, et le PC s'éteint net : document non enregistré perdu, partie interrompue, voire fichier corrompu
pendant une mise à jour. Plus rare mais plus grave, une **surtension** liée à un orage peut endommager l'alimentation,
la carte mère ou la box. Deux équipements répondent à ces risques : la **multiprise parafoudre** et l'**onduleur**.
Ils ne font pas la même chose. Voici comment choisir.

## Les trois problèmes électriques à connaître

| Problème | Ce qui se passe | Conséquence pour le PC |
|---|---|---|
| **Coupure** ou micro-coupure | Le courant disparaît, quelques millisecondes ou plusieurs heures | Extinction brutale, travail perdu, risque de corruption de données |
| **Surtension** transitoire | Pic de tension très bref, souvent lié à la foudre ou à des commutations sur le réseau | Composants endommagés, parfois détruits |
| **Sous-tension** ou fluctuations | La tension baisse ou varie pendant un moment | Redémarrages inattendus, instabilité |

Une bonne **alimentation PC** encaisse déjà de petites variations et intègre des protections. Pour bien la choisir,
voyez notre guide sur [l'alimentation PC](/blog/choisir-son-alimentation-pc/). Mais elle n'est pas conçue pour
résister à une forte surtension, et elle ne peut rien faire si le courant disparaît.

## La multiprise parafoudre : la protection de base

Un **parafoudre** absorbe les pics de tension et les dévie vers la terre avant qu'ils n'atteignent vos appareils. C'est
l'équipement minimum pour un PC fixe, une box ou une console. Pour bien la choisir :

- **Vérifiez la norme** : en Europe, les parafoudres pour basse tension relèvent de la norme **EN 61643-11**. Une simple
  multiprise avec un interrupteur lumineux n'est pas un parafoudre.
- **Branchez-la sur une prise reliée à la terre** : sans terre, le parafoudre ne peut pas évacuer la surtension et ne
  protège presque rien.
- **Protégez aussi les autres câbles** : une surtension peut arriver par la ligne téléphonique, la fibre avec sa box ou
  le câble d'antenne. Certains modèles ont des entrées dédiées pour ces lignes.
- **Surveillez le voyant** : les composants de protection s'usent à chaque choc absorbé. Beaucoup de modèles ont un
  témoin qui s'éteint quand la protection n'est plus assurée : il faut alors remplacer la multiprise.

Une limite à connaître : aucun parafoudre ne garantit une protection totale contre un coup de foudre très proche. En
cas de gros orage, **débrancher** le PC et la box reste la seule protection absolue.

## L'onduleur : de l'autonomie en cas de coupure

Un **onduleur** (UPS en anglais, pour *Uninterruptible Power Supply*) contient une **batterie**. Si le courant coupe,
il prend le relais instantanément. Il ne s'agit pas de continuer à jouer pendant des heures : son autonomie, de
quelques minutes en général avec un PC, sert à **enregistrer son travail et éteindre proprement**. La plupart des
onduleurs intègrent aussi un parafoudre.

Il existe trois grandes technologies :

| Type | Fonctionnement | Pour qui |
|---|---|---|
| **Off-line** (ou *standby*) | Laisse passer le courant du réseau et bascule sur batterie en cas de coupure | Usage bureautique simple |
| **Line-interactive** | Comme l'off-line, mais corrige aussi les sous-tensions et surtensions légères sans puiser dans la batterie | Le meilleur compromis pour un PC à la maison |
| **On-line** (double conversion) | Reconstruit en permanence un courant propre à partir de la batterie, sans aucune bascule | Serveurs, matériel sensible, réseau électrique instable |

Regardez aussi la **forme du signal** produit sur batterie. Les onduleurs d'entrée de gamme fournissent souvent une
**sinusoïde approchée** (en escalier). Certaines alimentations PC modernes, notamment celles avec PFC actif, s'en
accommodent mal et peuvent s'éteindre au moment de la bascule. Une **sinusoïde pure** évite ce problème : c'est le
choix le plus sûr pour un PC de jeu.

## Bien dimensionner son onduleur

La puissance d'un onduleur s'affiche souvent en **VA** (volt-ampères), mais ce qui compte pour vous, ce sont les **watts
(W)**, généralement indiqués à côté et toujours plus faibles. Pour choisir :

1. **Additionnez la consommation réelle** de ce que vous voulez secourir : la tour, l'écran principal et la box. Un
   wattmètre ou les tests de votre configuration donnent une bonne idée de la consommation en charge.
2. **Prenez de la marge** : un onduleur utilisé près de sa limite offre très peu d'autonomie. Visez une puissance en
   watts nettement supérieure à votre consommation.
3. **N'y branchez pas tout** : une imprimante laser, un radiateur ou une enceinte puissante n'ont rien à faire sur
   l'onduleur. Beaucoup de modèles ont des prises « parafoudre seul », sans batterie, pour ces appareils.

Pensez enfin au **câble USB** fourni : relié au PC, il permet à l'onduleur de signaler la coupure. Windows le reconnaît
souvent comme une batterie, et vous pouvez régler une **mise en veille prolongée ou un arrêt automatique** quand
l'autonomie devient faible, même si vous n'êtes pas devant l'écran. Les marques proposent aussi leur propre logiciel.

## Ce que ça change pour vous

1. **Minimum vital** : une multiprise parafoudre aux normes, sur une prise avec terre, pour le PC et la box.
2. **Si vous perdez souvent du travail** ou si votre quartier connaît des coupures, un onduleur **line-interactive** à
   **sinusoïde pure** est le bon choix. Changez sa batterie quand l'autonomie baisse nettement, en général après
   quelques années.
3. **Une protection électrique ne remplace pas une sauvegarde** : un disque peut toujours lâcher. Appliquez la
   [règle du 3-2-1](/blog/sauvegarder-son-pc-regle-3-2-1/) pour vos fichiers importants.

*Informations à jour au 19 décembre 2026.*
