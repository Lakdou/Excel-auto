---
title: "Git : branches, fusion et pull requests pour travailler à plusieurs"
description: "Créer une branche, fusionner son travail, résoudre un conflit, ouvrir une pull request sur GitHub : la méthode pour développer une fonctionnalité sans casser le code des autres. Commandes testées."
pubDate: 2026-12-01T01:50:00Z
category: dev
kind: guide
icon: branch
tags: ["Git", "GitHub", "Guide"]
---

Travailler directement sur la branche principale d'un projet, c'est prendre le risque d'y laisser du code à moitié
fini, ou d'écraser le travail d'un collègue. La solution de Git : les **branches**. Chaque fonctionnalité se développe
à part, puis rejoint le projet une fois prête, souvent après relecture via une **pull request**. Voici la méthode, pas à
pas.

## Une branche, c'est quoi ?

Une branche est une ligne de développement indépendante. La branche principale, souvent appelée `main`, contient la
version stable. Vous créez une branche pour chaque nouvelle fonctionnalité ou correction, vous y faites vos commits,
puis vous la **fusionnez** dans `main` quand tout fonctionne. Pendant ce temps, `main` reste intacte.

## Créer une branche et y travailler

```bash
git switch -c ajout-contact
```

Cette commande crée la branche `ajout-contact` et s'y place. Travaillez ensuite normalement :

```bash
git add README.md
git commit -m "Ajoute le contact"
```

Donnez à vos branches des noms courts et parlants : `correction-connexion`, `page-contact`, `ajout-export-csv`.

Pour voir les branches existantes et celle où vous êtes (marquée d'une étoile) :

```bash
git branch
```

## Fusionner une branche

Une fois le travail terminé, revenez sur `main` et fusionnez :

```bash
git switch main
git merge ajout-contact
```

Si `main` n'a pas bougé entre-temps, Git avance simplement la branche (il affiche `Fast-forward`). Sinon, il crée un
commit de fusion qui réunit les deux historiques. La branche fusionnée peut ensuite être supprimée :

```bash
git branch -d ajout-contact
```

## Résoudre un conflit

Si les deux branches ont modifié **les mêmes lignes** d'un fichier, Git ne peut pas choisir à votre place :

```text
CONFLICT (content): Merge conflict in f.txt
Automatic merge failed; fix conflicts and then commit the result.
```

Le fichier concerné contient alors les deux versions, entourées de marqueurs :

```text
<<<<<<< HEAD
Ligne B
=======
Ligne A
>>>>>>> ajout-contact
```

- Entre `<<<<<<< HEAD` et `=======` : votre version actuelle (sur `main`).
- Entre `=======` et `>>>>>>>` : la version de la branche fusionnée.

Modifiez le fichier pour garder le bon contenu, **supprimez les marqueurs**, puis terminez la fusion :

```bash
git add f.txt
git commit
```

En cas de doute, `git merge --abort` annule la fusion et vous ramène à l'état d'avant. Les éditeurs comme VS Code
proposent aussi des boutons pour accepter l'une ou l'autre version.

## La pull request : faire relire avant de fusionner

Sur GitHub, on ne fusionne généralement pas soi-même dans `main` : on ouvre une **pull request** (PR), qui propose
d'intégrer sa branche.

1. **Envoyez votre branche** sur GitHub :

   ```bash
   git push -u origin ajout-contact
   ```

2. **Ouvrez la pull request** : GitHub affiche un bouton pour le faire juste après le push. Décrivez ce que vous avez
   changé et pourquoi.
3. **La relecture** : vos collègues commentent le code ligne par ligne, demandent des modifications ou approuvent.
   Pour corriger, faites simplement de nouveaux commits sur la même branche et poussez-les : la PR se met à jour.
4. **Les vérifications automatiques** : si le dépôt utilise l'intégration continue, les tests se lancent sur la PR,
   comme expliqué dans notre guide sur [GitHub Actions](/blog/github-actions-tests-automatiques/).
5. **La fusion** : une fois la PR approuvée et les tests au vert, elle est fusionnée dans `main`.

## Les bonnes pratiques

1. **Une branche par sujet** : une fonctionnalité ou une correction, pas tout à la fois.
2. **Des branches courtes** : plus une branche vit longtemps, plus les conflits sont probables. Fusionnez souvent.
3. **Mettez votre branche à jour** régulièrement avec les derniers changements de `main` (`git merge main` depuis
   votre branche) pour régler les conflits au fur et à mesure.
4. **Ne travaillez jamais directement sur `main`** dans un projet partagé : de nombreux dépôts le bloquent d'ailleurs.
5. **Gardez sous la main les commandes de rattrapage** de notre guide des
   [commandes Git essentielles](/blog/git-commandes-essentielles/), en cas de fausse manœuvre.

## Ce que ça change pour vous

1. **`git switch -c`** pour créer une branche, **`git merge`** pour la fusionner.
2. **Un conflit n'est pas une catastrophe** : choisissez le bon contenu, retirez les marqueurs, puis `git add` et
   `git commit`.
3. **La pull request** permet relecture et tests automatiques avant que le code n'arrive dans `main`.

*Informations à jour au 1er décembre 2026.*
