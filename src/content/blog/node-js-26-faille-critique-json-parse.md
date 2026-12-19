---
title: "Node.js 26 : une faille critique dans JSON.parse, mettez à jour vers 26.15.1"
description: "Un bug de corruption mémoire dans le moteur V8 permet de faire planter, voire de prendre le contrôle d'un serveur Node.js 26 avec une simple chaîne JSON piégée. Les versions 22 et 24 ne sont pas touchées. Qui est concerné et comment se protéger."
pubDate: 2026-12-19T03:50:00Z
category: dev
kind: actu
icon: code
tags: ["Node.js", "Sécurité", "JavaScript", "Actu"]
---

Le projet Node.js a publié un **correctif d'urgence** pour une faille jugée **critique**, référencée
**CVE-2026-143945**. Elle se trouve dans le code qui analyse le JSON, la fonction `JSON.parse()`, utilisée par
pratiquement toutes les applications web en JavaScript. Seule la branche **Node.js 26** est concernée, et la correction
est disponible dans la version **26.15.1**. L'avis figure sur le
[blog officiel de Node.js](https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability) et a été
détaillé par [The Hacker News](https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html),
[Socket](https://socket.dev/blog/nodejs-json-parse-rce) et
[Aikido](https://www.aikido.dev/blog/nodejs-json-parse-rce-cve-2026-143945).

## Ce que permet la faille

Le problème est un **bug de corruption mémoire** dans l'analyseur JSON de **V8**, le moteur JavaScript de Google que
Node.js embarque. En envoyant une donnée JSON spécialement construite, un attaquant peut :

- **faire planter** le processus Node.js, et donc rendre le service indisponible ;
- selon l'avis de Node.js, aller jusqu'à **exécuter du code arbitraire** sur le serveur : l'équipe du projet a
  démontré que c'était possible.

Le point le plus inquiétant : l'attaque peut se faire **à distance et sans authentification**. Un serveur qui reçoit du
JSON d'internet (une API, un formulaire, un webhook) et le passe à `JSON.parse()` est exposé, et c'est le cas de
l'immense majorité des applications. L'éditeur de sécurité OX Security lui attribue un score CVSS de **9,8 sur 10**.
Selon The Hacker News, aucune exploitation dans la nature n'avait été signalée au 18 décembre. Il ne faut pas pour autant
attendre pour corriger.

## Qui est concerné

| Version de Node.js | Statut |
|---|---|
| **26.0.0 à 26.15.0** | Vulnérable : passez à **26.15.1** ou plus récent |
| **22.x et 24.x** | Non concernées : elles utilisent une version plus ancienne de V8 |
| **27 (préversions alpha)** | Les premières préversions sont touchées ; à éviter en production de toute façon |

Attention à la confusion : le 9 décembre, Node.js avait déjà publié des versions de sécurité (22.24.0, 24.24.0 et
26.15.0) corrigeant **17 autres vulnérabilités**, surtout dans HTTP/2, TLS et la cryptographie, comme le résume
[Patchstack](https://patchstack.com/articles/nodejs-december-2026-security-release/). Ces mises à jour restent
nécessaires, mais **26.15.0 ne corrige pas** la faille `JSON.parse()`. Il faut bien la 26.15.1.

Les sources ne s'accordent pas sur la date exacte de publication de la 26.15.1 : entre le 12 et le 17 décembre selon
les documents. Peu importe : si vous êtes en Node.js 26, vérifiez votre version maintenant.

## Comment vérifier et corriger

Commencez par regarder la version utilisée, sur votre machine comme sur vos serveurs :

```bash
node --version
```

Si la réponse commence par `v26.` et se situe avant `v26.15.1`, mettez à jour. Selon votre installation :

- **Avec nvm** : `nvm install 26` installe la dernière version 26 disponible, puis `nvm alias default 26` pour en faire
  la version par défaut.
- **Avec Docker** : reconstruisez vos images à partir d'une image `node:26` récente, et évitez d'épingler une
  ancienne version précise comme `node:26.15.0`.
- **En intégration continue** : si vos workflows utilisent `actions/setup-node` avec `node-version: 26`, la prochaine
  exécution récupère normalement la dernière version 26. Vérifiez-le dans les journaux.

Dernier point, souvent oublié : **redémarrez les processus**. Installer le nouveau binaire ne protège rien tant que
l'ancien processus Node.js tourne encore en mémoire.

## Ce que ça change pour vous

1. **Vous êtes en Node.js 26** : mettez à jour vers 26.15.1 dès que possible et redémarrez vos services. C'est la seule
   vraie protection.
2. **Vous êtes en Node.js 22 ou 24** : vous n'êtes pas concerné par cette faille, mais installez les versions de
   sécurité du 9 décembre si ce n'est pas déjà fait. Comprendre les [numéros de version](/blog/numeros-de-version-semver-expliques/)
   aide à savoir quelle mise à jour est sûre.
3. **Faites de la veille sécurité une habitude** : abonnez-vous aux annonces de sécurité de vos outils et surveillez
   vos dépendances, comme on l'explique dans notre guide sur les
   [paquets malveillants npm et PyPI](/blog/paquets-malveillants-npm-pypi-se-proteger/).

*Informations à jour au 19 décembre 2026.*
