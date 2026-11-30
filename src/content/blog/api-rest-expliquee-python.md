---
title: "API REST : comprendre et appeler une API en Python, pas à pas"
description: "Requêtes GET et POST, codes de réponse HTTP, JSON, gestion des erreurs : ce qu'est une API REST et comment l'utiliser en Python avec la bibliothèque requests, avec une mini-API locale pour s'entraîner. Exemples testés."
pubDate: 2026-11-30T04:50:00Z
category: dev
kind: guide
icon: code
tags: ["Python", "API", "Guide"]
---

Météo, cartes, paiements, réseaux sociaux, assistants d'IA : la plupart des services en ligne proposent une **API**, une
porte d'entrée qui permet à un programme de leur demander des données ou de déclencher une action. La forme la plus
répandue est l'**API REST**, qui repose sur le protocole du Web, HTTP. Voici comment elle fonctionne, et comment
l'utiliser en Python.

## Le principe : une requête, une réponse

Votre programme envoie une **requête** à une adresse (l'*endpoint*), le serveur renvoie une **réponse**, le plus souvent
au format [JSON](/blog/json-explique-simplement/). La requête précise une **méthode**, qui indique l'intention :

| Méthode | Usage | Exemple |
|---|---|---|
| **GET** | Lire des données | Obtenir la liste des jeux |
| **POST** | Créer un élément | Ajouter un jeu |
| **PUT** / **PATCH** | Modifier un élément | Changer le titre d'un jeu |
| **DELETE** | Supprimer un élément | Retirer un jeu |

La réponse contient un **code de statut**, un nombre qui résume le résultat :

| Code | Signification |
|---|---|
| **200** | Tout s'est bien passé |
| **201** | L'élément a été créé |
| **400** | La requête est mal formée |
| **401** / **403** | Authentification manquante ou accès refusé |
| **404** | La ressource n'existe pas |
| **429** | Trop de requêtes : il faut ralentir |
| **500** | Erreur du côté du serveur |

Retenez la règle : les codes en **2xx** signalent un succès, en **4xx** une erreur de votre côté, en **5xx** une erreur
du serveur.

## Une mini-API pour s'entraîner

Pour tester sans compte ni clé, créons une petite API avec la seule bibliothèque standard de Python. Enregistrez ce code
dans `serveur.py`, puis lancez-le avec `python serveur.py` dans un premier terminal :

```python
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

jeux = [{"id": 1, "titre": "Hades"}, {"id": 2, "titre": "Celeste"}]

class API(BaseHTTPRequestHandler):
    def repondre(self, code, donnees):
        corps = json.dumps(donnees).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(corps)))
        self.end_headers()
        self.wfile.write(corps)

    def do_GET(self):
        if self.path == "/jeux":
            self.repondre(200, jeux)
        else:
            self.repondre(404, {"erreur": "introuvable"})

    def do_POST(self):
        if self.path != "/jeux":
            return self.repondre(404, {"erreur": "introuvable"})
        taille = int(self.headers.get("Content-Length", 0))
        nouveau = json.loads(self.rfile.read(taille))
        nouveau["id"] = len(jeux) + 1
        jeux.append(nouveau)
        self.repondre(201, nouveau)

HTTPServer(("127.0.0.1", 8000), API).serve_forever()
```

Le serveur écoute à l'adresse `http://127.0.0.1:8000`, c'est-à-dire sur votre propre ordinateur. Arrêtez-le avec
`Ctrl + C` quand vous avez terminé.

## Appeler l'API avec requests

La bibliothèque **requests** est la plus utilisée pour appeler une API en Python. Installez-la avec
`pip install requests`, puis, dans un second terminal, lancez ce fichier `client.py` :

```python
import requests

URL = "http://127.0.0.1:8000"

reponse = requests.get(f"{URL}/jeux", timeout=10)
print(reponse.status_code)
for jeu in reponse.json():
    print(jeu["id"], jeu["titre"])

reponse = requests.post(f"{URL}/jeux", json={"titre": "Hollow Knight"}, timeout=10)
print(reponse.status_code, reponse.json())
```

Résultat :

```text
200
1 Hades
2 Celeste
201 {'titre': 'Hollow Knight', 'id': 3}
```

- `requests.get` envoie une requête GET ; `.json()` transforme la réponse en listes et dictionnaires Python.
- `requests.post(..., json=...)` envoie des données en JSON. Le serveur répond **201** : le jeu a été créé.
- `timeout=10` évite que le programme reste bloqué indéfiniment si le serveur ne répond pas. Ne l'oubliez jamais.

## Gérer les erreurs

Une API peut répondre par une erreur : il faut le prévoir. La méthode `raise_for_status()` déclenche une exception si le
code est une erreur :

```python
reponse = requests.get(f"{URL}/inconnu", timeout=10)
print(reponse.status_code)
try:
    reponse.raise_for_status()
except requests.HTTPError as erreur:
    print("Erreur :", erreur)
```

Résultat :

```text
404
Erreur : 404 Client Error: Not Found for url: http://127.0.0.1:8000/inconnu
```

## Avec une vraie API : les règles à respecter

1. **Lisez la documentation** : elle liste les endpoints, les paramètres et les formats attendus.
2. **Protégez votre clé d'API** : la plupart des services exigent une clé, souvent transmise dans un en-tête
   (`headers={"Authorization": "Bearer …"}`). Ne l'écrivez jamais dans le code : rangez-la dans une
   [variable d'environnement](/blog/variables-d-environnement-et-fichier-env/).
3. **Respectez les limites** : les services fixent un nombre maximal de requêtes. En cas de code **429**, attendez avant
   de réessayer.
4. **Mettez en cache** les réponses qui changent peu, pour éviter des appels inutiles.

La [documentation de requests](https://requests.readthedocs.io/) détaille les en-têtes, les paramètres d'URL et
l'envoi de fichiers.

## Ce que ça change pour vous

1. **Une API REST, c'est une requête HTTP et une réponse JSON** : GET pour lire, POST pour créer.
2. **Le code de statut dit tout** : 2xx succès, 4xx erreur de votre côté, 5xx erreur du serveur.
3. **En Python, `requests` + `timeout` + `raise_for_status()`** : la base d'un appel fiable.

*Informations à jour au 30 novembre 2026.*
