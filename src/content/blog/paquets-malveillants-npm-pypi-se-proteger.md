---
title: "Paquets malveillants npm et PyPI : les bons réflexes pour se protéger"
description: "Faux paquets aux noms trompeurs, scripts d'installation piégés, dépendances détournées : comment fonctionnent les attaques visant npm et PyPI, et les commandes et habitudes simples qui protègent vos projets."
pubDate: 2026-11-29T20:50:00Z
category: dev
kind: guide
icon: code
tags: ["Sécurité", "npm", "Python", "Guide"]
---

Chaque semaine, de nouveaux paquets malveillants sont repérés sur npm (JavaScript) et PyPI (Python), les deux grands
dépôts de bibliothèques open source. Leur but : voler des mots de passe, des jetons d'accès ou des clés stockés sur la
machine du développeur, ou s'infiltrer dans les logiciels qui les utilisent. Bonne nouvelle : quelques habitudes et
commandes simples réduisent fortement le risque.

## Comment ces attaques fonctionnent

| Technique | Le principe |
|---|---|
| **Le typosquatting** | Un paquet au nom presque identique à un paquet populaire, en comptant sur une faute de frappe : une lettre en plus, un tiret à la place d'un point… |
| **Le script d'installation piégé** | npm peut exécuter automatiquement des scripts (`preinstall`, `postinstall`) au moment de l'installation : le code malveillant s'exécute avant même que vous utilisiez le paquet. |
| **Le compte de mainteneur volé** | Un pirate prend le contrôle du compte d'un auteur légitime et publie une nouvelle version piégée d'un paquet connu. |
| **Le nom inventé** | Un assistant de code suggère parfois une bibliothèque qui n'existe pas ; des pirates enregistrent ces noms pour piéger ceux qui les installent sans vérifier. |

## 1. Vérifiez un paquet avant de l'installer

Avant d'ajouter une dépendance, prenez trente secondes pour consulter sa page sur [npmjs.com](https://www.npmjs.com/) ou
[pypi.org](https://pypi.org/) :

- **le nom exact**, lettre par lettre, de préférence copié depuis la documentation officielle du projet ;
- **le dépôt de code** associé, son activité et ses mainteneurs ;
- **l'ancienneté** et le nombre de téléchargements : un paquet publié hier, au nom proche d'un outil célèbre, doit vous
  alerter.

Les suggestions d'un assistant d'IA se vérifient de la même manière : nos [7 règles pour coder avec une
IA](/blog/bien-coder-avec-une-ia/) détaillent ce réflexe.

## 2. Verrouillez vos versions avec un fichier de verrouillage

Le fichier `package-lock.json` (npm) enregistre la version exacte de chaque dépendance, et même de chaque dépendance de
dépendance. Ajoutez-le à Git, et utilisez dans vos scripts et votre intégration continue :

```bash
npm ci
```

Contrairement à `npm install`, cette commande installe **exactement** ce que décrit le fichier de verrouillage, et
s'arrête avec une erreur s'il ne correspond plus au fichier `package.json`. Une nouvelle version piégée ne peut donc pas
s'inviter discrètement.

En Python, l'équivalent consiste à figer les versions dans `requirements.txt`, et à aller plus loin avec des
**empreintes** (hashes) que pip vérifie :

```bash
pip install --require-hashes -r requirements.txt
```

Avec cette option, pip refuse d'installer tout fichier dont l'empreinte ne correspond pas à celle attendue.

## 3. Méfiez-vous des scripts d'installation

Pour installer un paquet sans exécuter ses scripts automatiques :

```bash
npm install --ignore-scripts
```

Vous pouvez aussi en faire le réglage par défaut avec `npm config set ignore-scripts true`. Attention : certains
paquets légitimes ont besoin de leurs scripts pour fonctionner, par exemple pour compiler du code natif ou télécharger un
binaire. Il faudra alors les autoriser au cas par cas.

## 4. Auditez régulièrement vos dépendances

Ces commandes comparent vos dépendances aux bases de vulnérabilités connues :

```bash
npm audit
```

```bash
pip install pip-audit
pip-audit
```

Résultat attendu quand tout va bien, côté npm :

```text
found 0 vulnerabilities
```

Sur GitHub, activez aussi **Dependabot**, qui vous alerte et propose automatiquement des mises à jour quand une faille
est découverte dans une de vos dépendances.

## 5. Limitez les dégâts en cas de problème

- **Ne laissez pas traîner vos secrets** : jetons, clés d'API et mots de passe doivent rester hors du code, comme
  l'explique notre guide sur les [variables d'environnement et le fichier .env](/blog/variables-d-environnement-et-fichier-env/).
- **Activez la double authentification** sur vos comptes npm, PyPI et GitHub, surtout si vous publiez des paquets.
- **Réduisez les dépendances** : chaque bibliothèque ajoutée est une porte d'entrée de plus. Pour une fonction de trois
  lignes, écrivez-la vous-même.
- **Travaillez dans des environnements isolés** (environnement virtuel Python, conteneur) pour les projets que vous
  testez.

## Si vous avez installé un paquet malveillant

1. **Supprimez-le** et réinstallez vos dépendances à partir d'un fichier de verrouillage sain.
2. **Changez tous les secrets** présents sur la machine : jetons GitHub et npm, clés d'API, clés SSH, mots de passe
   enregistrés dans le navigateur.
3. **Vérifiez l'activité de vos comptes** (connexions, publications, dépôts) et révoquez les jetons inconnus.
4. En cas de doute sur l'état de la machine, **réinstallez-la** plutôt que de tenter un nettoyage partiel.

## Ce que ça change pour vous

1. **Vérifiez le nom et la page d'un paquet** avant chaque installation, y compris quand une IA le suggère.
2. **Fichier de verrouillage + `npm ci`** (ou hashes avec pip) : vous installez exactement ce que vous avez validé.
3. **Auditez, limitez les dépendances et protégez vos secrets** : en cas d'incident, les dégâts restent contenus.

*Informations à jour au 29 novembre 2026.*
