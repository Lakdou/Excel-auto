---
title: "Meta lance Muse Glimmer 1.5, une IA ouverte qui tourne sur une seule carte graphique"
description: "Meta publie Muse Glimmer 1.5, un modèle de 30 milliards de paramètres sous licence Apache 2.0, pensé pour coder et faire tourner des agents IA en local, sur un PC ou un Mac, sans connexion. Ce qu'il promet et le matériel qu'il demande."
pubDate: 2026-12-19T08:50:00Z
category: ia
kind: actu
icon: neural
tags: ["Meta", "IA locale", "Open source", "Actu"]
---

Après Google et OpenAI, c'est au tour de **Meta** de dégainer un nouveau modèle. L'entreprise a publié le 18 décembre
**Muse Glimmer 1.5**, un modèle d'IA de **30 milliards de paramètres** à **poids ouverts**, conçu pour fonctionner
**directement sur votre ordinateur**, avec une seule carte graphique grand public ou un Mac compatible, et **sans
connexion internet**. Il est disponible sur le [site développeurs de Meta](https://dev.meta.ai/models/muse-glimmer) et
sur Hugging Face, comme le détaille [Digital Trends](https://www.digitaltrends.com/computing/metas-muse-glimmer-1-5-brings-agent-level-ai-to-your-own-hardware/).

## Ce que propose Muse Glimmer 1.5

Meta présente ce modèle comme son **meilleur modèle ouvert local** à ce jour, avec un accent sur deux usages :

- **La programmation** : écrire, corriger et expliquer du code, directement dans votre environnement de travail.
- **Les agents** : des tâches en plusieurs étapes où l'IA enchaîne les actions, par exemple explorer un projet, modifier
  des fichiers et lancer des commandes.

Le modèle est publié sous **licence Apache 2.0**, l'une des licences open source les plus permissives : on peut
l'utiliser, le modifier et l'intégrer dans un produit commercial. Pour aller avec, Meta a aussi rendu open source
**muse-inference**, un moteur conçu pour tirer le meilleur des cartes graphiques grand public.

Côté performances, Meta affirme dans son annonce que Muse Glimmer 1.5 devance quatre modèles de taille comparable sur
17 des 18 tests de référence qu'il a menés, selon Digital Trends. Comme toujours, ces résultats viennent de l'éditeur
lui-même : il faudra attendre des comparaisons indépendantes pour juger sur pièces.

## Quel matériel faut-il ?

C'est tout l'intérêt de ce modèle : il ne demande pas un serveur, mais il n'est pas non plus taillé pour n'importe quel
ordinateur. Meta le propose en pleine précision et en **versions quantifiées**, c'est-à-dire compressées pour occuper
moins de mémoire au prix d'une légère perte de qualité.

| Configuration | Ce qu'on peut en attendre |
|---|---|
| **Carte graphique avec 24 Go de mémoire vidéo** | La cible principale : selon les chiffres de Meta, une version quantifiée y tient avec une grande fenêtre de contexte |
| **Mac Apple Silicon avec beaucoup de mémoire unifiée** | Compatible, d'après Meta, la mémoire unifiée servant de mémoire vidéo |
| **Carte graphique avec 8 à 12 Go** | Trop juste pour ce modèle : mieux vaut un modèle plus petit |

Ces besoins s'expliquent simplement : un modèle de 30 milliards de paramètres doit tenir en mémoire, et la
« mémoire de travail » de la conversation (le contexte) en consomme aussi. Si vous débutez, notre guide pour
[faire tourner une IA en local](/blog/faire-tourner-une-ia-en-local/) explique les outils et les notions de base.

## Pourquoi c'est intéressant

Une IA locale a des avantages concrets :

- **Confidentialité** : votre code et vos documents ne quittent jamais votre machine. Un argument fort pour les
  entreprises et les projets sensibles.
- **Pas d'abonnement ni de limite d'usage** : une fois le modèle téléchargé, il fonctionne sans frais supplémentaires,
  hors électricité.
- **Fonctionnement hors ligne** : dans le train, en déplacement ou sur un réseau restreint.

En contrepartie, un modèle local de cette taille reste en général moins puissant que les plus gros modèles disponibles
dans le cloud, et il sollicite fortement la carte graphique. C'est tout le débat entre
[modèles ouverts et fermés](/blog/modeles-ia-ouverts-ou-fermes/) : plus de contrôle d'un côté, plus de puissance brute
de l'autre.

## Une fin d'année très chargée

Ce lancement intervient le même jour que **Gemini Helium** chez Google et **GPT-Live-1.2** chez OpenAI. La stratégie de
Meta se distingue toutefois : là où ses concurrents misent sur des modèles accessibles via leurs services en ligne,
Meta continue de publier des modèles que chacun peut télécharger et faire tourner chez soi.

## Ce que ça change pour vous

1. **Vous avez une carte graphique de 24 Go** : Muse Glimmer 1.5 est l'un des modèles les plus intéressants à tester
   pour coder en local, gratuitement et en privé.
2. **Votre machine est plus modeste** : ne forcez pas. Un modèle plus petit sera plus fluide et souvent suffisant pour
   des tâches simples.
3. **Gardez un œil critique** : un modèle local peut se tromper comme les autres. Relisez et testez le code qu'il
   produit avant de l'utiliser.

*Informations à jour au 19 décembre 2026.*
