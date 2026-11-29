---
title: "Hallucinations de l'IA : pourquoi elle invente, et comment s'en protéger"
description: "Fausses citations, sources inexistantes, chiffres erronés, code imaginaire : pourquoi les modèles d'IA affirment des choses fausses avec aplomb, dans quels cas le risque est le plus fort, et la méthode pour vérifier."
pubDate: 2026-11-29T09:50:00Z
category: ia
kind: guide
icon: neural
tags: ["IA", "Fiabilité", "Guide"]
---

Une IA conversationnelle peut citer un livre qui n'existe pas, attribuer une phrase à quelqu'un qui ne l'a jamais
prononcée ou inventer une fonction de programmation, le tout sur un ton parfaitement assuré. On appelle cela une
**hallucination**. Ce n'est pas un bug rare, mais une conséquence directe du fonctionnement de ces outils. La bonne
nouvelle : on peut apprendre à repérer les situations à risque, et à vérifier efficacement.

## Pourquoi l'IA invente

Un modèle de langage ne consulte pas une base de faits : il **prédit la suite la plus plausible** d'un texte, mot après
mot, à partir de ce qu'il a appris pendant son entraînement. Le plus souvent, plausible et vrai coïncident. Mais pas
toujours :

- **quand l'information est rare** dans ses données d'entraînement (un détail technique précis, une personne peu
  connue), le modèle comble le vide avec quelque chose de vraisemblable ;
- **quand l'information est récente**, postérieure à sa date de coupure, il ne peut pas la connaître, sauf s'il a accès
  à une recherche en ligne ;
- **quand la question suppose une réponse**, il a tendance à en fournir une plutôt qu'à reconnaître qu'il ne sait pas.

Ces notions (modèle de langage, date de coupure, contexte) sont détaillées dans notre
[lexique de l'IA](/blog/lexique-de-l-ia/).

## Les situations les plus à risque

| Type de contenu | Exemple d'hallucination |
|---|---|
| **Citations et sources** | Un article, une étude ou un livre qui n'existe pas, avec un titre et un auteur crédibles |
| **Liens** | Une adresse web bien formée… qui ne mène nulle part |
| **Chiffres et dates** | Un pourcentage précis ou une date inventés, présentés comme établis |
| **Droit et santé** | Une décision de justice ou une posologie fictive |
| **Code** | Une fonction ou une bibliothèque qui n'existe pas |

Les conséquences peuvent être sérieuses. En 2023, aux États-Unis, des avocats ont été sanctionnés par un juge fédéral
pour avoir présenté au tribunal des décisions de justice inventées par ChatGPT, qu'ils n'avaient pas vérifiées.

Côté développement, les bibliothèques imaginaires posent même un **risque de sécurité** : des personnes malveillantes
peuvent publier un paquet portant le nom inventé par une IA, en espérant qu'un développeur l'installe sans vérifier.

## Comment réduire les hallucinations

Quelques habitudes diminuent nettement le risque :

1. **Fournissez les documents** : collez le texte, le rapport ou la documentation sur lequel l'IA doit s'appuyer, et
   demandez-lui de ne répondre qu'à partir de ce contenu. C'est le principe du *RAG*.
2. **Autorisez le doute** : précisez « si tu ne sais pas, dis-le » ; cela réduit la tendance à inventer.
3. **Demandez les sources**, puis vérifiez-les : un lien ou une référence fournis par l'IA doivent être ouverts et lus.
4. **Découpez les questions complexes** en étapes, plus faciles à contrôler une par une.
5. **Utilisez la recherche en ligne** quand l'outil le propose, pour les sujets d'actualité.

Ces réflexes complètent la méthode décrite dans notre guide pour
[bien rédiger un prompt](/blog/bien-rediger-un-prompt/).

## La méthode de vérification

Avant d'utiliser une réponse pour quelque chose d'important :

- **Isolez les affirmations vérifiables** : noms, chiffres, dates, citations, références ;
- **Remontez à la source primaire** : le site officiel, le texte de loi, la documentation, l'article original, et non
  un résumé ;
- **Testez le code** au lieu de le croire : exécutez-le, lancez les tests, vérifiez que chaque bibliothèque existe
  bien dans le registre officiel avant de l'installer ;
- **Méfiez-vous de la précision excessive** : un chiffre très précis sans source est un signal d'alerte, pas une
  garantie ;
- **Croisez avec une deuxième source indépendante** pour les informations qui comptent.

Un bon repère : traitez une réponse d'IA comme le brouillon d'un stagiaire brillant mais distrait. Souvent juste,
parfois faux, et toujours à relire.

## Ce que ça change pour vous

1. **Une IA produit du plausible, pas du vrai** : le ton assuré ne garantit rien.
2. **Vigilance maximale** sur les citations, les liens, les chiffres, le droit, la santé et le code.
3. **Vérifiez à la source** tout ce qui sert à une décision, un document officiel ou un programme.

*Informations à jour au 29 novembre 2026.*
