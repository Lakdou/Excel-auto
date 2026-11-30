---
title: "Clés SSH : se connecter à un serveur et à GitHub sans mot de passe"
description: "Créer une paire de clés SSH, l'ajouter à un serveur ou à GitHub, utiliser l'agent SSH et un fichier de configuration : la méthode pas à pas, sous Windows, macOS et Linux, avec les règles de sécurité à respecter. Commandes testées."
pubDate: 2026-11-30T16:50:00Z
category: dev
kind: guide
icon: code
tags: ["SSH", "Sécurité", "Guide"]
---

**SSH** est le protocole qui permet de se connecter à distance à un serveur, ou d'envoyer son code vers GitHub, de façon
chiffrée. Plutôt que de taper un mot de passe à chaque fois, on utilise une **paire de clés** : c'est à la fois plus
pratique et bien plus sûr. Voici comment la créer et l'utiliser, en quelques commandes.

## Le principe : une clé publique, une clé privée

Une paire de clés SSH comprend deux fichiers :

| Fichier | Rôle | À partager ? |
|---|---|---|
| **Clé privée** (`id_ed25519`) | Prouve votre identité | **Jamais**. Elle ne quitte pas votre ordinateur |
| **Clé publique** (`id_ed25519.pub`) | Permet au serveur de vous reconnaître | Oui, c'est fait pour |

Vous déposez la clé publique sur le serveur ou sur GitHub. Lors de la connexion, votre ordinateur prouve qu'il possède
la clé privée correspondante, sans jamais l'envoyer.

## Étape 1 : générer la paire de clés

Ouvrez un terminal. Sous Windows 10 et 11, le client OpenSSH est inclus : utilisez PowerShell. Si le terminal vous est
peu familier, commencez par notre guide des [commandes de base](/blog/terminal-commandes-de-base/).

```bash
ssh-keygen -t ed25519 -C "vous@exemple.fr"
```

- `-t ed25519` choisit un algorithme moderne, sûr et rapide ;
- `-C` ajoute un commentaire, souvent votre adresse e-mail, pour reconnaître la clé.

La commande propose d'enregistrer la clé dans le dossier `.ssh` de votre dossier personnel : acceptez avec Entrée. Elle
demande ensuite une **phrase de passe** : choisissez-en une. Elle chiffre votre clé privée, qui restera inutilisable si
quelqu'un vole le fichier.

Vous obtenez deux fichiers. La clé publique, sur une seule ligne, ressemble à ceci :

```text
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAA… vous@exemple.fr
```

## Étape 2 : ajouter la clé à un serveur

Sous Linux et macOS, une commande copie la clé publique sur le serveur :

```bash
ssh-copy-id utilisateur@adresse-du-serveur
```

Vous tapez une dernière fois votre mot de passe, et c'est terminé. Sous Windows, où cette commande n'existe pas,
copiez le contenu de `id_ed25519.pub` dans le fichier `~/.ssh/authorized_keys` du serveur, une clé par ligne.

Connectez-vous ensuite simplement avec :

```bash
ssh utilisateur@adresse-du-serveur
```

## Étape 3 : ajouter la clé à GitHub

1. Affichez votre clé publique (`cat ~/.ssh/id_ed25519.pub`) et copiez la ligne entière.
2. Sur GitHub, ouvrez les paramètres de votre compte, rubrique **SSH and GPG keys**, puis **New SSH key**, et collez-la.
3. Testez la connexion :

```bash
ssh -T git@github.com
```

GitHub répond par un message de bienvenue indiquant votre nom d'utilisateur. Vous pouvez maintenant cloner et envoyer
du code avec les adresses en `git@github.com:…`, comme dans notre guide des
[commandes Git essentielles](/blog/git-commandes-essentielles/).

## Étape 4 : ne taper sa phrase de passe qu'une fois

L'**agent SSH** garde la clé déverrouillée en mémoire pendant votre session. Sous Linux et macOS :

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Sous Windows, le service « OpenSSH Authentication Agent » joue le même rôle, une fois activé dans les services.
Sous macOS, le trousseau peut aussi mémoriser la phrase de passe.

## Bonus : le fichier de configuration

Pour ne plus retenir d'adresses ni de noms d'utilisateur, créez le fichier `~/.ssh/config` :

```text
Host monserveur
    HostName 203.0.113.10
    User alice
    IdentityFile ~/.ssh/id_ed25519
```

Il suffit ensuite de taper `ssh monserveur`.

## Les règles de sécurité

1. **Ne partagez jamais la clé privée**, ne l'envoyez par aucun message, ne la placez jamais dans un dépôt Git.
2. **Protégez-la par une phrase de passe.**
3. **Gardez des droits stricts** : sous Linux et macOS, la clé privée doit être lisible par vous seul (`chmod 600`).
   `ssh-keygen` applique ces droits automatiquement.
4. **Une clé par appareil** : si un ordinateur est perdu ou volé, vous ne supprimez que sa clé, sur GitHub et sur vos
   serveurs.
5. **Sur vos serveurs**, une fois les clés en place, vous pouvez désactiver la connexion par mot de passe pour bloquer
   les tentatives d'intrusion par force brute.

## Ce que ça change pour vous

1. **`ssh-keygen -t ed25519`** crée une paire de clés en une commande.
2. **La clé publique se partage, la clé privée jamais** : c'est elle qui prouve votre identité.
3. **Phrase de passe + agent SSH** : la sécurité sans ressaisie permanente.

*Informations à jour au 30 novembre 2026.*
