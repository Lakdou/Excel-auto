---
title: "AWS dévoile Project C2 : l'IA et les preuves mathématiques pour traquer les bugs"
description: "À sa conférence re:Invent, AWS présente Project C2, un outil qui associe modèles de langage et preuves formelles pour débusquer des bugs rares. Il en aurait déjà trouvé plus de 800 dans des projets open source. AWS annonce aussi Kiro Crews, des équipes d'agents de code."
pubDate: 2026-12-01T05:50:00Z
category: ia
kind: actu
icon: neural
tags: ["IA", "AWS", "Actu"]
---

Amazon Web Services (AWS) a ouvert sa grande conférence annuelle **re:Invent**, organisée à Las Vegas jusqu'au
4 décembre, avec une série d'annonces centrées sur les **agents d'IA** pour les développeurs. La plus originale
s'appelle **Project C2** (pour *Code Confidence*) : un outil qui combine les modèles de langage avec des **preuves
mathématiques** pour repérer des bugs que l'IA seule ne voit pas.

## Project C2 : prouver plutôt que deviner

Selon l'[annonce officielle d'AWS](https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss)
et le site [ITdaily](https://itdaily.com/news/software/aws-project-c2-bugs-automated-reasoning/), Project C2
fonctionne en plusieurs étapes :

1. il lit le code et sa documentation pour **déduire le comportement attendu** ;
2. il tente de **prouver mathématiquement** que le programme respecte ce comportement, grâce à des outils de
   raisonnement automatisé comme l'assistant de preuve **Lean** ;
3. quand la preuve échoue, il **construit un test qui reproduit le bug**, évalue sa gravité et propose une correction.

L'intérêt : certains bugs, notamment dans les systèmes distribués où de nombreux événements se produisent en parallèle,
n'apparaissent que dans des enchaînements très rares. Un modèle de langage qui lit le code les manque facilement, alors
qu'une preuve explore systématiquement les cas possibles.

## Plus de 800 bugs trouvés, selon AWS

AWS affirme que Project C2 a déjà découvert **plus de 800 bugs dans 22 projets open source** populaires, et que les
corrections ont été transmises à leurs mainteneurs. L'entreprise compte aussi s'en servir pour renforcer la sécurité de
plusieurs de ses propres services, dont les bases de données Aurora et DynamoDB et le stockage Elastic Block Store.

Ces chiffres proviennent d'AWS : l'entreprise n'a pas publié de taux de fausses alertes, et des évaluations
indépendantes seront nécessaires pour juger de l'efficacité réelle de l'outil. Project C2 est pour l'instant proposé en
**accès anticipé**.

## Kiro Crews : des équipes d'agents de code

AWS a également présenté **Kiro Crews**, une évolution de son outil de programmation assistée par IA. Selon
[SiliconANGLE](https://siliconangle.com/2026/11/30/aws-reinvent-2026-the-cloud-desktop-becomes-the-control-point-for-ai-agents/)
et la couverture spécialisée, il s'agit d'un espace de travail partagé où plusieurs **agents d'IA collaborent** sur un
projet et réutilisent des compétences communes. Les développeurs peuvent leur confier des tâches récurrentes :
relecture des pull requests, mise à jour des dépendances, analyse des alertes de sécurité.

Ces agents illustrent la tendance du moment, que nous détaillions dans notre guide sur les
[agents IA](/blog/agents-ia-expliques/) : des IA qui n'attendent plus une question, mais enchaînent des actions de
manière autonome.

## Ce qu'il faut en retenir

Ces annonces montrent un mouvement de fond : à mesure que l'IA écrit davantage de code, la **vérification** devient
l'enjeu principal. Les approches comme Project C2, qui cherchent des garanties mathématiques plutôt que de faire
confiance au modèle, répondent précisément à ce besoin. Elles ne remplacent pas pour autant les bonnes pratiques
décrites dans nos [7 règles pour coder avec une IA](/blog/bien-coder-avec-une-ia/) : relire, tester, comprendre.

## Ce que ça change pour vous

1. **Pour les développeurs**, des outils de vérification plus poussés arrivent, capables de trouver des bugs rares
   et de proposer des corrections.
2. **Les agents de code deviennent des coéquipiers** chargés de tâches répétitives, sous la supervision des humains.
3. **Prudence sur les chiffres** : les 800 bugs annoncés restent à confirmer par des tests indépendants.

*Informations à jour au 1er décembre 2026.*
