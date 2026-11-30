---
title: "Mistral lance Clipstral, un modèle ouvert pour chercher dans images, vidéos et textes"
description: "Le français Mistral AI publie Mistral Multimodal Embed, surnommé Clipstral : un modèle à poids ouverts, sous licence Apache 2.0, qui place images, vidéos et textes dans un même espace pour les retrouver par une simple recherche."
pubDate: 2026-11-30T17:50:00Z
category: ia
kind: actu
icon: neural
tags: ["IA", "Mistral", "Actu"]
---

La start-up française **Mistral AI** a publié ce lundi 30 novembre un nouveau modèle, **Mistral Multimodal Embed**,
surnommé **Clipstral**. Il ne génère ni texte ni image : c'est un modèle d'**embedding**, conçu pour la recherche. Il
transforme images, vidéos et textes en représentations comparables entre elles, ce qui permet par exemple de retrouver
une vidéo à partir d'une phrase. Ses poids sont téléchargeables librement, sous licence **Apache 2.0**.

## Un modèle d'embedding, c'est quoi ?

Un modèle d'embedding convertit un contenu en une longue liste de nombres, un **vecteur**, qui résume son sens. Deux
contenus proches par le sens obtiennent des vecteurs proches. C'est la brique de base des moteurs de recherche
« intelligents » et des systèmes de type **RAG**, qui vont chercher des documents avant de répondre, comme l'explique
notre [lexique de l'IA](/blog/lexique-de-l-ia/).

La particularité de Clipstral est d'être **multimodal** : selon la
[fiche du modèle sur Hugging Face](https://huggingface.co/mistralai/Mistral-Multimodal-Embed-1B), il place les images,
les vidéos et des textes en plusieurs langues dans **un même espace** de 1 024 dimensions. Une requête écrite en
français peut ainsi retrouver une photo ou un extrait vidéo, sans que ceux-ci aient été décrits ou étiquetés à la main.

## Ce que l'on sait du modèle

| Caractéristique | Détail |
|---|---|
| **Taille** | Environ 1,24 milliard de paramètres |
| **Architecture** | Deux encodeurs : un pour les images et vidéos, un pour le texte |
| **Contenus pris en charge** | Images, vidéos, textes multilingues |
| **Licence** | Apache 2.0, usage commercial autorisé |
| **Accès** | Poids sur Hugging Face, ou via l'API de Mistral |

Avec sa taille modeste, le modèle tient sur une seule carte graphique pour serveur, selon
[The Next Web](https://thenextweb.com/news/mistral-clipstral-multimodal-embedding). Dans son
[annonce](https://mistral.ai/news/mistral-multimodal-embed/), Mistral indique qu'il peut être déployé dans
l'infrastructure de l'entreprise, dans un cloud privé, ou utilisé via son API.

Mistral affirme qu'aucun modèle ouvert plus petit n'obtient de meilleurs scores à la fois en recherche d'images et de
vidéos. Ces résultats proviennent toutefois de **ses propres évaluations** : il faudra attendre des tests
indépendants pour les confirmer.

## À quoi ça peut servir

- **Rechercher dans une photothèque ou des archives vidéo** en décrivant ce que l'on cherche, au lieu de compter sur
  des mots-clés saisis à la main.
- **Classer automatiquement** des images ou des vidéos par thème.
- **Construire un assistant** capable d'aller chercher des documents visuels pour appuyer ses réponses.
- **Détecter des doublons** ou des contenus similaires dans une grande collection.

Le fait que les poids soient ouverts compte : une entreprise peut faire tourner le modèle chez elle, sans envoyer ses
images à un service externe. Notre guide sur les [modèles ouverts ou fermés](/blog/modeles-ia-ouverts-ou-fermes/)
détaille les avantages de cette approche.

## Ce que ça change pour vous

1. **Pour le grand public, rien d'immédiat** : Clipstral est un outil pour les développeurs, pas une application.
2. **Pour les développeurs**, c'est une brique gratuite et ouverte pour ajouter la recherche d'images et de vidéos par
   le texte à une application, y compris en français.
3. **Un signal pour l'écosystème européen** : Mistral continue de publier des modèles ouverts, sous une licence
   permissive.

*Informations à jour au 30 novembre 2026.*
