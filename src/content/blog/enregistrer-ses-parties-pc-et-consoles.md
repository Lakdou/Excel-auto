---
title: "Enregistrer ses parties : capturer ses meilleurs moments sur PC et console"
description: "Barre de jeu Xbox, outils Nvidia et AMD, OBS Studio, bouton de partage des consoles : comment enregistrer une partie ou garder les 30 dernières secondes d'une action, avec les bons réglages pour ne pas perdre en fluidité."
pubDate: 2026-11-29T22:50:00Z
category: gaming
kind: guide
icon: gamepad
tags: ["Gaming", "Vidéo", "Guide"]
---

Une action improbable, un boss vaincu au dernier moment, un bug hilarant : ces moments méritent d'être gardés. Bonne
nouvelle, il n'est pas nécessaire d'installer un logiciel compliqué. Windows, les pilotes graphiques et les consoles
intègrent déjà des outils de capture, dont un mode très pratique qui **enregistre en continu les dernières secondes**
de jeu. Voici comment s'en servir.

## Le principe à connaître : la relecture instantanée

La plupart des outils proposent deux façons d'enregistrer :

- **l'enregistrement classique** : vous lancez la capture, puis vous l'arrêtez ;
- **la relecture instantanée** (*Instant Replay*) : l'outil garde en permanence les dernières secondes ou minutes de
  jeu en mémoire, et vous les sauvegardez d'un raccourci **après** le moment marquant.

C'est le second mode qui change tout : plus besoin de prévoir l'action, il suffit de réagir juste après.

## Sur PC : les outils déjà installés

| Outil | Pour qui | Comment l'ouvrir |
|---|---|---|
| **Barre de jeu Xbox** | Tous les PC sous Windows | `Windows + G` ; `Windows + Alt + R` lance ou arrête l'enregistrement |
| **Application Nvidia** | Cartes graphiques Nvidia | `Alt + Z` ouvre le menu ; relecture instantanée et enregistrement s'y activent |
| **AMD Software: Adrenalin Edition** | Cartes graphiques AMD | Onglet d'enregistrement du logiciel ; `Alt + R` ouvre le menu en jeu |

Les raccourcis indiqués sont ceux par défaut ; ils peuvent varier selon la version et se modifient dans les réglages de
chaque outil. Les outils de Nvidia et d'AMD ont un atout : ils utilisent l'**encodeur vidéo intégré** à la carte
graphique, une puce dédiée qui compresse la vidéo sans presque rien prendre aux performances du jeu.

## OBS Studio : l'outil complet et gratuit

Pour aller plus loin (ajouter sa webcam, son micro, plusieurs sources ou diffuser en direct), la référence est
[OBS Studio](https://obsproject.com/), gratuit et open source, disponible sur Windows, macOS et Linux. Les bases :

1. **Ajoutez une source « Capture de jeu »** (ou « Capture d'écran » si le jeu n'est pas détecté) dans une scène.
2. **Choisissez un encodeur matériel** dans les réglages de sortie : NVENC pour Nvidia, AMF pour AMD, Quick Sync pour
   les puces graphiques Intel. L'encodeur logiciel (x264) sollicite le processeur et peut ralentir le jeu.
3. **Préférez un format résistant aux plantages** : MKV, ou le MP4 hybride des versions récentes. Un fichier MP4
   classique peut devenir illisible si l'enregistrement s'interrompt brutalement.
4. **Activez le « tampon de relecture »** pour profiter, là aussi, de la relecture instantanée.

L'assistant de configuration automatique d'OBS, proposé au premier lancement, choisit des réglages adaptés à votre PC.

## Sur console : le bouton dédié

Les consoles récentes ont toutes un bouton de capture sur la manette :

- **PlayStation 5** : le bouton **Créer**, à gauche du pavé tactile, ouvre le menu de capture ; il permet d'enregistrer
  une vidéo ou de sauvegarder les dernières minutes de jeu.
- **Xbox Series X|S** : le bouton **Partager**, au centre de la manette : un appui prend une capture d'écran, un appui
  long enregistre les derniers instants de jeu.
- **Nintendo Switch et Switch 2** : le bouton de **capture** : un appui prend une photo, un appui long sauvegarde les
  dernières secondes de vidéo.

Sur PlayStation et Xbox, la durée gardée en mémoire se règle dans les paramètres de capture. Les vidéos se
transfèrent ensuite vers un téléphone ou un ordinateur, avec la méthode propre à chaque console.

## Les bons réglages

- **Résolution et images par seconde** : 1080p à 60 images par seconde est un excellent compromis. La 4K donne de très
  gros fichiers, pour un intérêt limité si vous partagez sur les réseaux sociaux.
- **Débit vidéo** : plus il est élevé, plus l'image est nette, mais plus le fichier est lourd. Les réglages proposés
  par défaut conviennent dans la plupart des cas.
- **Le son** : séparez si possible le son du jeu et celui du micro sur deux pistes, pour pouvoir les régler au montage.
- **L'espace disque** : une vidéo de bonne qualité prend vite plusieurs gigaoctets par heure. Enregistrez sur un SSD avec
  de la place libre, et faites le tri régulièrement.

## Si le jeu saccade pendant l'enregistrement

1. **Vérifiez que l'encodeur matériel est bien utilisé**, et non l'encodage par le processeur.
2. **Baissez la résolution ou le nombre d'images par seconde** de la capture, pas forcément ceux du jeu.
3. **Fermez les applications inutiles** en arrière-plan.

Si les à-coups persistent même sans enregistrer, le problème vient d'ailleurs : notre guide sur les
[saccades en jeu](/blog/saccades-en-jeu-frametime-et-shaders/) vous aide à trouver la cause. Pensez aussi aux
[réglages de Windows 11 pour jouer](/blog/windows-11-reglages-pour-jouer/), qui concernent notamment la barre de jeu.

## Ce que ça change pour vous

1. **Activez la relecture instantanée** : vous ne raterez plus jamais un moment marquant.
2. **Les outils intégrés suffisent souvent** : barre de jeu Xbox, application Nvidia, logiciel AMD ou bouton de la
   console.
3. **Passez à OBS Studio** pour combiner webcam, micro et diffusion, en utilisant l'encodeur de votre carte graphique.

*Informations à jour au 29 novembre 2026.*
