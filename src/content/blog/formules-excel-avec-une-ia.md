---
title: "Écrire des formules Excel avec une IA : la bonne méthode pour des résultats justes"
description: "Une IA peut écrire en quelques secondes une RECHERCHEX ou une SOMME.SI.ENS que vous mettriez une heure à trouver. À condition de bien décrire votre tableau et de vérifier le résultat. Méthode, exemples de demandes et pièges à éviter."
pubDate: 2026-12-19T12:50:00Z
category: ia
kind: guide
icon: sheet
tags: ["Excel", "IA", "Formules", "Guide"]
---

Retrouver un prix dans un autre onglet, additionner les ventes d'une région sur une période, nettoyer une colonne de
noms : c'est le quotidien de beaucoup d'utilisateurs d'Excel, et c'est exactement le genre de tâche où un assistant IA
fait gagner un temps fou. Mais une IA peut aussi proposer une formule **fausse avec beaucoup d'assurance**. Voici une
méthode simple pour obtenir des formules justes, et les vérifier.

## 1. Décrire précisément son tableau

L'IA ne voit pas votre fichier (sauf si vous le lui envoyez, ce qui pose d'autres questions, voir plus bas). Elle a donc
besoin d'une description claire. Indiquez toujours :

- **les colonnes** et leur contenu : « colonne A : date, colonne B : région, colonne C : montant » ;
- **les noms des onglets** si la formule doit aller chercher des données ailleurs ;
- **la cellule** où la formule sera placée ;
- **le résultat attendu**, avec un exemple chiffré si possible ;
- **la version et la langue d'Excel** : en français, les fonctions ont des noms français (`SOMME`, `RECHERCHEX`…) et
  les arguments sont séparés par des **points-virgules**, pas par des virgules.

Ce dernier point évite l'erreur la plus fréquente : une formule anglaise (`SUMIFS` avec des virgules) collée dans un
Excel français, qui renvoie immédiatement une erreur. Les principes d'une bonne demande sont détaillés dans notre guide
pour [bien rédiger un prompt](/blog/bien-rediger-un-prompt/).

## 2. Des exemples de demandes efficaces

**Rechercher une valeur dans un autre onglet**

> Dans Excel en français, j'ai un onglet « Produits » avec la référence en colonne A et le prix en colonne C. Dans mon
> onglet « Commandes », la référence est en A2. Écris une formule pour B2 qui affiche le prix, ou « Introuvable » si la
> référence n'existe pas.

Réponse attendue, avec la fonction `RECHERCHEX` (disponible dans Microsoft 365 et les versions récentes d'Excel) :

```
=RECHERCHEX(A2;Produits!A:A;Produits!C:C;"Introuvable")
```

**Additionner selon plusieurs critères**

> Colonne A : date, colonne B : région, colonne C : montant. En F1, j'ai une date de début. Je veux la somme des montants
> de la région « Nord » à partir de cette date.

```
=SOMME.SI.ENS(C:C;B:B;"Nord";A:A;">="&F1)
```

Notez le `">="&F1` : l'opérateur de comparaison est écrit entre guillemets, puis collé à la cellule avec `&`. C'est un
détail que beaucoup oublient, et que l'IA gère bien si on lui décrit clairement le besoin.

**Comprendre une formule existante**

L'IA est aussi excellente pour **expliquer** une formule héritée d'un collègue. Collez-la et demandez : « Explique
cette formule étape par étape, en français simple. » C'est souvent le meilleur moyen d'apprendre.

## 3. Toujours vérifier

Une formule qui ne renvoie pas d'erreur n'est pas forcément juste. Avant de l'utiliser pour de vrai :

| Vérification | Comment faire |
|---|---|
| **Tester sur un petit exemple** | Prenez trois ou quatre lignes dont vous connaissez le résultat et comparez |
| **Vérifier les plages** | La formule pointe-t-elle vers les bonnes colonnes et le bon onglet ? |
| **Tester les cas limites** | Cellule vide, valeur absente, texte au lieu d'un nombre |
| **Utiliser l'outil d'Excel** | Formules > Évaluer la formule montre le calcul étape par étape |

Méfiez-vous en particulier des **fonctions qui n'existent pas**. Une IA peut inventer un nom de fonction plausible ou
proposer une fonction absente de votre version d'Excel. C'est une forme d'hallucination :
si Excel affiche `#NOM?`, la fonction est mal orthographiée ou inconnue de votre version.

## 4. Attention à vos données

Il est tentant d'envoyer directement son fichier à l'assistant. Avant de le faire, posez-vous la question : contient-il
des **données personnelles** (noms, adresses, salaires) ou **confidentielles** (chiffres d'affaires, clients) ? Si oui,
préférez décrire la structure du tableau avec des données inventées, ou vérifiez les règles de votre entreprise sur
l'usage des outils d'IA. Pour un tableau, la description des colonnes suffit presque toujours.

## 5. Quand passer à autre chose qu'une formule

Si vous enchaînez des formules de plus en plus complexes pour retraiter les mêmes fichiers chaque semaine, une formule
n'est peut-être plus le bon outil. Power Query, intégré à Excel, ou un petit script peuvent automatiser tout le
traitement. Notre guide pour [automatiser Excel avec Python](/blog/automatiser-excel-avec-python/) montre comment, et
l'IA peut là aussi vous aider à écrire le code.

## Ce que ça change pour vous

1. **Décrivez avant de demander** : colonnes, onglets, cellule cible, langue d'Excel. Une bonne description vaut une
   bonne formule.
2. **Vérifiez sur un exemple connu** : quelques lignes testées à la main suffisent à repérer la plupart des erreurs.
3. **Apprenez au passage** : demandez à l'IA d'expliquer chaque formule. Au bout de quelques semaines, vous en écrirez
   beaucoup seul.

*Informations à jour au 19 décembre 2026.*
