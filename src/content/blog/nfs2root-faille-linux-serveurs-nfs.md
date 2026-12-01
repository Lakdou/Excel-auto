---
title: "NFS2ROOT : une faille critique du noyau Linux menace les serveurs de fichiers NFS"
description: "Une faille vieille de douze ans dans le serveur NFS intégré au noyau Linux permet à un attaquant distant, sans mot de passe, de prendre le contrôle total d'une machine. Qui est concerné, comment vérifier et que faire."
pubDate: 2026-12-01T12:50:00Z
category: dev
kind: actu
icon: code
tags: ["Linux", "Sécurité", "Actu"]
---

Une faille de sécurité **critique**, baptisée **NFS2ROOT**, vient d'être révélée dans le noyau Linux. Elle touche le
serveur de partage de fichiers **NFS** intégré au système et permet à un attaquant distant, **sans authentification**,
d'obtenir les droits **root**, c'est-à-dire le contrôle total de la machine. Le problème existe depuis environ douze
ans. Des correctifs sont disponibles : les administrateurs de serveurs concernés doivent les appliquer rapidement.

## Ce que l'on sait

Selon [BleepingComputer](https://www.bleepingcomputer.com/news/security/new-nfs2root-linux-flaw-can-let-attackers-gain-root-privileges/)
et [ITdaily](https://itdaily.com/news/software/nfs2root-linux-flaw-root-privileges/) :

- la faille est référencée **CVE-2026-99362** et notée **9,8 sur 10** en gravité ;
- il s'agit d'un **dépassement de mémoire** (*heap buffer overflow*) dans `nfsd`, le serveur NFS du noyau ;
- elle est présente depuis la **version 3.16** du noyau, sortie en 2014 ;
- un attaquant peut en profiter **à distance**, sans compte ni mot de passe, pour exécuter du code avec les droits les
  plus élevés.

Selon plusieurs sources, du code d'exploitation circule déjà publiquement, ce qui rend la mise à jour d'autant plus
urgente. [TechRadar](https://www.techradar.com/pro/security/linux-users-beware-a-12-year-old-bug-could-let-hackers-gain-access-to-everything-you-hold-dear)
souligne l'ancienneté exceptionnelle du bug.

## Qui est concerné ?

Pas tous les ordinateurs sous Linux, loin de là. Sont concernées les machines qui font tourner le **serveur NFS du
noyau** avec les versions **4.1 ou 4.2** du protocole activées. C'est typiquement le cas de :

- **serveurs de fichiers** en entreprise ;
- certains **NAS** (serveurs de stockage) basés sur Linux ;
- des **clusters** et infrastructures de conteneurs qui partagent des volumes par NFS.

Un PC sous Linux qui se contente de **monter** un partage NFS, en tant que client, n'est pas concerné par cette faille.

## Comment vérifier

Sur un serveur Linux, quelques commandes de terminal permettent de savoir si le service tourne. Si le terminal vous est
peu familier, voyez notre guide des [commandes de base](/blog/terminal-commandes-de-base/).

```bash
# Le service NFS est-il actif ? (le nom varie selon la distribution)
systemctl is-active nfs-server
systemctl is-active nfs-kernel-server

# Le port NFS (2049) est-il en écoute ?
ss -tln | grep 2049

# Quelle version du noyau est installée ?
uname -r
```

Si le service est inactif et que rien n'écoute sur le port 2049, la machine n'expose pas le serveur NFS.

## Que faire ?

1. **Mettez à jour le noyau** avec le gestionnaire de paquets de votre distribution, puis **redémarrez** : un nouveau
   noyau ne s'applique qu'au redémarrage.
2. **Ne vous fiez pas seulement au numéro de version** : les distributions intègrent souvent les correctifs dans leurs
   propres versions du noyau. Consultez l'avis de sécurité de votre distribution pour savoir si votre noyau est corrigé.
3. **Limitez l'accès au port 2049** avec un pare-feu, aux seules machines qui en ont besoin. Un serveur NFS ne devrait
   jamais être accessible depuis Internet.
4. **Désactivez le serveur NFS** s'il ne sert à rien.
5. **Pour un NAS du commerce**, installez la mise à jour du fabricant dès qu'elle est disponible et vérifiez qu'il
   n'est pas exposé sur Internet.

Une faille de ce type rappelle aussi l'intérêt d'une bonne stratégie de sauvegarde, avec une copie hors ligne, comme
l'explique notre guide sur [la règle 3-2-1](/blog/sauvegarder-son-pc-regle-3-2-1/).

## Ce que ça change pour vous

1. **Si vous administrez un serveur ou un NAS sous Linux** avec un partage NFS, mettez à jour et redémarrez sans tarder.
2. **Les PC qui utilisent seulement des partages NFS** en tant que clients ne sont pas concernés par cette faille.
3. **Règle générale** : n'exposez jamais un service de partage de fichiers directement sur Internet.

*Informations à jour au 1er décembre 2026.*
