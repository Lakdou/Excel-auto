---
title: "RAM : dual channel, XMP et EXPO, bien installer et régler sa mémoire"
description: "Votre mémoire tourne peut-être bien moins vite que prévu. Bons emplacements, dual channel, profils XMP et EXPO, MT/s et MHz, vérification et stabilité : le guide pour tirer le meilleur de votre RAM."
pubDate: 2026-11-29T19:50:00Z
category: hardware
kind: guide
icon: ram
tags: ["Hardware", "RAM", "Guide"]
---

Vous avez acheté un kit de mémoire annoncé à 6000 MT/s, mais il fonctionne peut-être à une vitesse bien plus basse
sans que vous le sachiez. C'est l'un des oublis les plus fréquents lors du montage d'un PC. Avec la mémoire devenue
très chère, autant profiter pleinement de chaque barrette. Deux réglages font l'essentiel du travail : **le dual
channel** et **le profil XMP ou EXPO**.

## Le dual channel : deux barrettes valent mieux qu'une

Les processeurs grand public communiquent avec la mémoire par **deux canaux**. Avec une seule barrette, un seul canal
travaille ; avec deux barrettes bien placées, les deux fonctionnent en parallèle et la **bande passante mémoire double**
en théorie. Les jeux, la partie graphique intégrée des processeurs et de nombreuses applications en profitent
nettement.

Conséquence pratique : **mieux vaut deux barrettes de 16 Go qu'une seule de 32 Go**.

## Les bons emplacements

Sur une carte mère à quatre emplacements, deux barrettes ne se mettent pas n'importe où. Le plus souvent, il faut
utiliser les **deuxième et quatrième emplacements** en partant du processeur, souvent notés A2 et B2. Ce n'est pas une
règle universelle : **le manuel de la carte mère indique l'ordre exact**, parfois aussi sérigraphié sur la carte.

Quelques précautions :

- **DDR4 et DDR5 ne sont pas compatibles** entre elles : l'encoche est placée différemment, et la carte mère n'accepte
  qu'un seul type.
- **Achetez un kit** plutôt que des barrettes séparées : les modules d'un même kit sont testés ensemble.
- **Quatre barrettes** chargent davantage le contrôleur mémoire : en DDR5, elles obligent souvent à baisser la vitesse.
  Deux barrettes de plus grande capacité sont généralement un meilleur choix.

## XMP et EXPO : le réglage que tout le monde oublie

Par défaut, la mémoire démarre à une vitesse standard prudente, définie par l'organisme de normalisation JEDEC, par
exemple 4800 MT/s pour beaucoup de barrettes DDR5. La vitesse inscrite sur la boîte n'est atteinte qu'en activant un
**profil** enregistré dans la barrette :

| Profil | Plateforme | Où le trouver |
|---|---|---|
| **XMP** (Intel Extreme Memory Profile) | Conçu par Intel, reconnu aussi par la plupart des cartes mères AMD | BIOS, souvent dans le menu de la mémoire ou l'overclocking |
| **EXPO** (Extended Profiles for Overclocking) | Conçu par AMD pour la DDR5 | BIOS des cartes mères compatibles |

Le profil règle d'un coup la fréquence, les **timings** (les délais de réponse de la mémoire) et la tension recommandés
par le fabricant. Pour l'activer, entrez dans le BIOS au démarrage, cherchez l'option XMP, EXPO ou DOCP selon la
marque, choisissez le premier profil, puis enregistrez et redémarrez.

**Bon à savoir** : au premier démarrage après une installation ou un changement de réglage, un PC en DDR5 peut rester
écran noir plus longtemps que d'habitude. La carte mère « entraîne » la mémoire pour trouver les bons paramètres.
Patientez quelques minutes avant de conclure à une panne.

## MT/s ou MHz : pourquoi le chiffre semble divisé par deux

La mémoire **DDR** (*Double Data Rate*) transfère deux données par cycle d'horloge. Une barrette DDR5-6000 effectue
donc 6000 millions de transferts par seconde (**MT/s**), avec une horloge réelle de 3000 MHz. Les fabricants
écrivent souvent « 6000 MHz » par abus de langage. Si un logiciel de diagnostic affiche 3000 MHz, votre mémoire
tourne bien à 6000 MT/s.

## Vérifier sa configuration

Sous Windows, ouvrez le **Gestionnaire des tâches**, onglet *Performance*, puis *Mémoire*. Vous y trouverez :

- **la vitesse** de la mémoire, qui doit correspondre à celle de votre kit une fois le profil activé ;
- **les emplacements utilisés**, par exemple « 2 sur 4 ».

L'outil gratuit CPU-Z, onglet *Memory*, détaille aussi la fréquence, les timings et le nombre de canaux utilisés.

## En cas d'instabilité

Plantages, écrans bleus ou redémarrages après l'activation du profil ? Testez la mémoire avec l'outil **Diagnostic de
mémoire Windows** (tapez `mdsched` dans le menu Démarrer) ou avec [MemTest86](https://www.memtest86.com/), plus
complet. Si des erreurs apparaissent :

1. **Mettez à jour le BIOS** : les mises à jour améliorent souvent la compatibilité mémoire. Suivez notre guide pour
   [mettre à jour son BIOS](/blog/mettre-a-jour-son-bios/) sans risque.
2. **Essayez un profil moins rapide**, quand la barrette en propose plusieurs.
3. **Vérifiez que le kit figure dans la liste de compatibilité** de la carte mère (QVL), sur le site du fabricant.

Pour choisir la capacité à acheter dans le contexte actuel, consultez notre guide pour
[monter son PC gamer pendant la pénurie](/blog/monter-son-pc-gamer-pendant-la-penurie/).

## Ce que ça change pour vous

1. **Deux barrettes dans les bons emplacements** : le dual channel double la bande passante théorique.
2. **Activez XMP ou EXPO dans le BIOS** : sinon, votre mémoire tourne à vitesse réduite.
3. **Vérifiez dans le Gestionnaire des tâches**, et testez la stabilité en cas de plantage.

*Informations à jour au 29 novembre 2026.*
