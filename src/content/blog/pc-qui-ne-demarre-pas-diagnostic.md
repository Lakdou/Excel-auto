---
title: "PC qui ne démarre pas : diagnostiquer la panne pas à pas"
description: "Rien ne s'allume, les ventilateurs tournent mais l'écran reste noir, ou Windows refuse de se lancer : la méthode pour identifier la cause d'un PC qui ne démarre plus, des vérifications les plus simples aux outils de réparation de Windows."
pubDate: 2026-12-01T06:50:00Z
category: hardware
kind: guide
icon: tower
tags: ["Hardware", "Dépannage", "Guide"]
---

Vous appuyez sur le bouton, et rien ne se passe. Ou alors les ventilateurs tournent, mais l'écran reste noir. Avant de
paniquer ou de foncer chez un réparateur, une démarche méthodique permet souvent de trouver la cause soi-même, parfois
en quelques minutes. Le principe : partir du plus simple, et identifier à quelle étape le démarrage bloque.

## Étape 1 : rien ne s'allume du tout

Aucun voyant, aucun ventilateur : le PC ne reçoit sans doute pas de courant.

1. **L'interrupteur de l'alimentation**, à l'arrière du PC, doit être sur la position marche (I).
2. **Le câble d'alimentation** : vérifiez qu'il est bien enfoncé aux deux bouts, et essayez une autre prise murale,
   sans multiprise.
3. **Après un montage ou une intervention** : le câble 24 broches et le câble 8 broches du processeur sont-ils bien
   branchés sur la carte mère ? Le connecteur du bouton d'allumage du boîtier est-il au bon endroit ?
4. **Sur un portable**, branchez le chargeur, attendez quelques minutes, puis maintenez le bouton d'allumage enfoncé
   une trentaine de secondes avant de réessayer.

Si rien ne change, l'alimentation elle-même peut être en cause. C'est un composant à faire tester ou remplacer, en
privilégiant un modèle de qualité, comme l'explique notre guide pour
[choisir son alimentation](/blog/choisir-son-alimentation-pc/).

## Étape 2 : ça tourne, mais l'écran reste noir

Les ventilateurs démarrent, des voyants s'allument, mais rien ne s'affiche.

- **Le câble vidéo** : sur un PC avec carte graphique, l'écran doit être branché **sur la carte graphique**, pas sur
  les sorties de la carte mère. Vérifiez aussi l'entrée sélectionnée sur l'écran.
- **Les voyants de diagnostic** : beaucoup de cartes mères ont de petits voyants (souvent étiquetés CPU, DRAM, VGA,
  BOOT) ou un afficheur de codes. Celui qui reste allumé indique le composant en cause ; le manuel de la carte donne
  la signification exacte. Certaines cartes émettent aussi des **bips**, dont la séquence a un sens précis.
- **La mémoire** : retirez les barrettes et réinstallez-les fermement. Essayez avec **une seule barrette**, dans
  l'emplacement recommandé par le manuel. Une barrette défectueuse ou mal enfoncée est une cause très fréquente.
- **Après l'installation d'une mémoire DDR5**, le premier démarrage peut prendre plusieurs minutes : patientez avant de
  conclure à une panne.

## Étape 3 : réinitialiser le BIOS

Un réglage instable (overclocking, profil mémoire trop ambitieux) peut empêcher le démarrage. La solution consiste à
**effacer la mémoire du BIOS**, ou CMOS :

- avec le bouton ou le cavalier prévu à cet effet sur la carte mère (souvent noté CLR_CMOS, voir le manuel) ;
- ou en retirant la pile bouton de la carte mère quelques minutes, PC débranché.

Les réglages reviennent alors aux valeurs d'usine. Si le PC redémarre, réactivez ensuite les réglages un par un. Une
[mise à jour du BIOS](/blog/mettre-a-jour-son-bios/) peut aussi corriger des problèmes de compatibilité, notamment
avec un processeur ou une mémoire récents.

## Étape 4 : le BIOS s'affiche, mais pas Windows

Le PC démarre jusqu'au logo du fabricant ou au BIOS, puis s'arrête avec un message du type « aucun périphérique de
démarrage ».

- **Vérifiez que le disque est détecté** dans le BIOS. S'il n'apparaît pas, contrôlez ses câbles ou sa fixation dans
  l'emplacement M.2.
- **Contrôlez l'ordre de démarrage** : le disque contenant Windows doit être en premier. Retirez les clés USB et
  disques externes branchés, qui peuvent perturber le démarrage.

## Étape 5 : Windows plante au démarrage

Le logo de Windows apparaît, puis le PC redémarre en boucle ou affiche un écran bleu. Après plusieurs échecs, Windows
propose normalement son **environnement de récupération**, qui offre plusieurs outils :

| Outil | Quand l'utiliser |
|---|---|
| **Réparation du démarrage** | Windows ne parvient pas à se lancer |
| **Mode sans échec** | Démarrer avec le minimum de pilotes, pour désinstaller un pilote ou un logiciel fautif |
| **Restauration du système** | Revenir à un état antérieur, avant une mise à jour ou une installation problématique |
| **Désinstaller des mises à jour** | Annuler la dernière mise à jour de Windows |
| **Réinitialiser ce PC** | En dernier recours, réinstaller Windows en conservant ou non vos fichiers |

Si cet environnement ne s'affiche pas, une **clé USB d'installation de Windows**, créée depuis un autre ordinateur avec
l'outil officiel de Microsoft, permet d'y accéder.

## Quand faire appel à un professionnel

- Une **odeur de brûlé**, de la fumée ou un composant visiblement abîmé : débranchez tout et n'insistez pas.
- Un PC **sous garantie** : contactez le vendeur ou le fabricant avant d'ouvrir la machine.
- Des **données importantes sans sauvegarde** sur un disque qui n'est plus reconnu : un spécialiste de la récupération
  de données aura plus de chances de les sauver.

## Ce que ça change pour vous

1. **Identifiez l'étape où le démarrage bloque** : courant, affichage, BIOS ou Windows.
2. **Les causes les plus fréquentes sont simples** : câble, écran branché au mauvais endroit, mémoire mal enfoncée.
3. **Windows dispose d'outils de réparation intégrés** : réparation du démarrage, mode sans échec, restauration.

*Informations à jour au 1er décembre 2026.*
