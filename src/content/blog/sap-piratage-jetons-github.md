---
title: "SAP piraté via des jetons GitHub volés : les leçons pour les développeurs"
description: "Selon Der Spiegel, des pirates ont utilisé des jetons d'accès d'employés de SAP pour copier et modifier du code sur GitHub. SAP confirme un incident de sécurité. Ce qu'on sait, et comment protéger ses propres jetons."
pubDate: 2026-11-28T22:50:00Z
category: dev
kind: actu
icon: branch
tags: ["Sécurité", "GitHub", "Dev"]
---

Le géant allemand du logiciel SAP fait face à un incident de sécurité sérieux. Selon le magazine *Der Spiegel*,
des attaquants se sont procuré des **jetons d'accès** appartenant à des employés, et s'en sont servis pour copier
et modifier du code source hébergé sur GitHub. SAP a confirmé l'existence d'un incident, tout en affirmant n'avoir
trouvé aucun signe d'accès aux données de ses clients. Une affaire qui rappelle une leçon valable pour tous les
développeurs : un jeton, c'est une clé.

## Ce que l'on sait

Les révélations de *Der Spiegel*, publiées le 26 novembre, ont été reprises notamment par
[The Next Web](https://thenextweb.com/news/sap-security-incident-github-breach) et
[Cybersecurity News](https://cybersecuritynews.com/sap-security-incident/) :

| Point | Ce qui est rapporté |
|---|---|
| L'attaque | Des jetons d'authentification d'employés auraient été utilisés pour **lire, copier et modifier** du code dans des dépôts GitHub de SAP, selon une source interne citée par *Der Spiegel* |
| La réponse de SAP | L'entreprise confirme un incident de sécurité et dit n'avoir trouvé **aucun signe d'accès aux données métier de ses clients** |
| Les mesures | SAP aurait remplacé des clés de signature, restreint l'accès à ses dépôts et suspendu des processus de développement automatisés |
| Le nom de code | L'incident serait traité en interne sous le nom de « Project Granite » |

Beaucoup de questions restent ouvertes : comment les jetons ont été obtenus, quels dépôts ont été touchés, si du
code de produits commerciaux est concerné, et depuis quand. *Der Spiegel* évoque aussi l'usage possible d'outils
d'IA par les attaquants, une hypothèse que SAP n'a pas confirmée. Une bonne partie des détails repose sur une
source anonyme : ils doivent être pris avec prudence.

## Pourquoi c'est grave : la chaîne d'approvisionnement logicielle

Modifier le code d'un éditeur de logiciels, c'est potentiellement atteindre **tous ses clients**. Si un code
malveillant se glisse dans un produit, puis dans une mise à jour officielle, il arrive chez les utilisateurs avec
toutes les apparences de la légitimité. C'est ce qu'on appelle une attaque de la **chaîne d'approvisionnement
logicielle**.

C'est aussi pourquoi le remplacement des **clés de signature** compte : elles servent à prouver qu'un logiciel
provient bien de son éditeur. Si elles ont pu être exposées, il faut les changer pour que des versions modifiées
ne puissent pas passer pour authentiques.

## Les leçons pour vos propres projets

Pas besoin d'être SAP pour être concerné : un jeton GitHub qui fuite donne à n'importe qui les mêmes droits que
vous sur vos dépôts. Les bons réflexes :

1. **Préférez les jetons à portée limitée.** GitHub recommande ses jetons *fine-grained*, qui ne donnent accès
   qu'aux dépôts et aux actions choisis, plutôt que les anciens jetons « classiques »
   ([documentation GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)).
2. **Fixez une date d'expiration** aussi courte que possible : un jeton oublié ne doit pas rester valable des
   années.
3. **Ne mettez jamais un jeton dans le code.** Utilisez des variables d'environnement ou le gestionnaire de
   secrets de votre plateforme, et ajoutez vos fichiers `.env` au `.gitignore`.
4. **Activez la double authentification** sur votre compte : elle protège au moins l'accès à votre compte.
5. **Limitez les droits de vos automatisations** : un script d'intégration continue n'a souvent besoin que de
   lire le dépôt, pas de tout modifier.
6. **En cas de doute, révoquez** : un jeton se révoque en quelques secondes dans les paramètres du compte, et se
   recrée tout aussi vite.

Les mêmes principes valent pour les clés d'API des services d'IA, comme nous l'expliquons dans nos
[réflexes pour protéger vos données](/blog/ia-proteger-ses-donnees/).

## Ce que ça change pour vous

1. **Clients de SAP** : suivez les communications officielles de l'éditeur ; à ce stade, il dit n'avoir vu aucun
   accès aux données des clients.
2. **Développeurs** : faites l'inventaire de vos jetons, supprimez ceux qui ne servent plus et fixez une
   expiration aux autres. Pour revoir les bases de Git, voyez nos
   [10 commandes qui sauvent la mise](/blog/git-commandes-essentielles/).
3. **Une tendance de fond** : les attaques visent de plus en plus les outils des développeurs, car ils ouvrent la
   porte à tout le reste.

*Informations à jour au 28 novembre 2026.*
