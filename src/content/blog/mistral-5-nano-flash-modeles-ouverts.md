---
title: "Mistral 5 : Nano et Flash, les nouveaux modèles ouverts du champion français de l'IA"
description: "Mistral AI dévoile les deux premiers modèles de sa famille Mistral 5, Nano et Flash, à poids ouverts et conçus avec Nvidia. Une réponse directe aux modèles ouverts chinois. Ce qu'ils proposent, pour qui, et les limites de leur licence."
pubDate: 2026-12-19T16:50:00Z
category: ia
kind: actu
icon: neural
tags: ["Mistral", "Modèles ouverts", "Nvidia", "Actu"]
---

La start-up française **Mistral AI** a présenté le 17 décembre les deux premiers modèles de sa nouvelle génération,
**Mistral 5 Nano** et **Mistral 5 Flash**. Tous deux sont à **poids ouverts** : on peut les télécharger et les faire
tourner sur ses propres serveurs. Ils ont été développés avec **Nvidia** et sont pour l'instant proposés en
**préversion**. L'annonce figure sur le [site de Mistral](https://mistral.ai/news/mistral-5/) et a été couverte par
[TechCrunch](https://techcrunch.com/2026/12/17/mistral-takes-aim-at-chinas-open-ai-dominance-with-two-new-models/),
[TheNextWeb](https://thenextweb.com/news/mistral-5-nano-flash-open-weight-nvidia) et
[SiliconANGLE](https://siliconangle.com/2026/12/17/mistral-announces-nano-and-flash-the-first-two-mistral-5-ai-family-models/).

## Deux modèles, deux gabarits

| | Mistral 5 Nano | Mistral 5 Flash |
|---|---|---|
| **Paramètres au total** | Environ 95 milliards | Environ 422 milliards |
| **Paramètres actifs par requête** | Environ 7 milliards | Environ 24 milliards |
| **Matériel visé** | Une seule carte Nvidia de génération Hopper, selon Mistral | Serveurs plus puissants |
| **Fenêtre de contexte** | Jusqu'à un million de tokens, selon la [documentation de Mistral](https://docs.mistral.ai/models/mistral-5-flash) | Jusqu'à un million de tokens |

Les deux modèles reposent sur une architecture dite **« mélange d'experts »** (*mixture of experts*, ou MoE). Le modèle
contient un très grand nombre de paramètres, mais n'en utilise qu'une petite partie pour chaque requête : un
« aiguilleur » choisit les experts les plus adaptés à la question. Résultat : la qualité d'un très gros modèle, avec un
coût de calcul proche de celui d'un modèle bien plus petit. C'est ce qui permet à Nano de tourner sur un seul
accélérateur de centre de données.

Flash accepte aussi des **images** en entrée et sait utiliser des **outils** (appeler une fonction, interroger une
base), ce qui le destine aux agents IA. Sur l'indice d'Artificial Analysis, un classement indépendant qui agrège
plusieurs tests, Flash obtient un score de 40,4, selon TheNextWeb.

## Une réponse aux modèles ouverts chinois

TechCrunch résume l'enjeu : Mistral veut **reprendre du terrain face aux modèles ouverts chinois**, comme ceux
d'Alibaba (Qwen) ou de DeepSeek, devenus des références pour les entreprises qui veulent une IA performante, peu chère
et hébergée chez elles. En s'associant à Nvidia, Mistral mise sur des modèles optimisés pour le matériel le plus
répandu dans les centres de données.

C'est aussi un argument de **souveraineté** pour l'Europe : une entreprise ou une administration peut faire tourner un
modèle français sur ses propres machines, sans envoyer ses données à un service étranger. Pour comprendre les
avantages et les limites de cette approche, voyez notre comparatif entre [modèles ouverts et fermés](/blog/modeles-ia-ouverts-ou-fermes/).

## Attention à la licence

« Ouvert » ne veut pas dire « libre de toute condition ». Les deux modèles sont publiés sous une licence propre à
Mistral, présentée comme une version adaptée de la licence MIT. Selon plusieurs comptes rendus, elle impose un **accord
séparé aux très grandes entreprises**, au-delà d'un milliard de dollars de chiffre d'affaires annuel, ainsi qu'à
certains fournisseurs d'API. Pour un particulier, un développeur ou une PME, l'usage reste très large, mais il faut
**lire la licence** avant tout projet commercial.

## Où les essayer

Les deux modèles sont disponibles via l'**API de Mistral** et leurs poids sont publiés sur **Hugging Face**. Ce sont
des préversions : leurs performances et leurs conditions peuvent encore évoluer d'ici la version finale. Côté
particuliers, ils ne sont pas taillés pour un PC classique : même Nano demande un accélérateur professionnel. Pour une
IA qui tourne sur une carte graphique grand public, des modèles plus compacts, comme le récent
[Muse Glimmer 1.5 de Meta](/blog/meta-muse-glimmer-ia-locale-une-carte-graphique/), sont plus adaptés.

## Ce que ça change pour vous

1. **Développeurs** : Flash est une option sérieuse pour des agents ou des traitements de documents longs, via l'API ou
   en auto-hébergement. Testez-le sur vos propres cas avant de migrer.
2. **Entreprises** : un modèle performant, hébergeable en interne et développé en Europe, c'est un argument fort pour
   les données sensibles. Faites valider la licence par votre service juridique.
3. **Curieux** : ces modèles annoncent la suite de la famille Mistral 5. Les versions finales et d'autres tailles
   devraient suivre.

*Informations à jour au 19 décembre 2026.*
