# Gestion des utilisateurs React Express MySQL

Petit projet de gestion des utilisateurs realise avec React.js, Express.js et MySQL.

## Fonctionnalites

- Afficher la liste des utilisateurs
- Ajouter un utilisateur avec le formulaire a gauche
- Modifier un utilisateur avec une boite de dialogue
- Supprimer un utilisateur
- Confirmer avant la suppression
- Afficher un message apres suppression
- Valider les champs obligatoires et l'adresse email
- Afficher des animations simples dans l'interface

## Principe CRUD

| Operation | Action dans l'application | Route API |
| --- | --- | --- |
| Create | Ajouter un utilisateur | `POST /api/utilisateurs` |
| Read | Afficher la liste des utilisateurs | `GET /api/utilisateurs` |
| Read | Lire un utilisateur par identifiant | `GET /api/utilisateurs/:id` |
| Update | Modifier un utilisateur | `PUT /api/utilisateurs/:id` |
| Delete | Supprimer un utilisateur | `DELETE /api/utilisateurs/:id` |

## Technologies utilisees

- React.js
- Express.js
- MySQL
- XAMPP
- phpMyAdmin
- Vite
- Lucide React

## Installation

Installer les dependances du projet :

```bash
npm install
```

## Base de donnees

Demarrer XAMPP, puis lancer Apache et MySQL.

Ouvrir phpMyAdmin :

```text
http://localhost/phpmyadmin
```

Importer le fichier :

```text
database.sql
```

Ce fichier cree :

- la base de donnees `gestion_utilisateurs_db`
- la table `utilisateurs`
- quelques utilisateurs de test

## Configuration MySQL

La connexion MySQL se trouve dans :

```text
server/index.js
```

Configuration utilisee :

```js
host: "localhost"
user: "root"
password: ""
database: "gestion_utilisateurs_db"
```

Cette configuration correspond a XAMPP par defaut.

## Lancer le projet

Lancer React et Express en meme temps :

```bash
npm run dev
```

Ouvrir l'application :

```text
http://127.0.0.1:5173/
```

Tester l'API :

```text
http://localhost:3000/api/utilisateurs
```

## Captures de l'application

| Page principale | Dialogue de modification |
| --- | --- |
| ![Page principale](rapport/images/01-accueil.png) | ![Dialogue de modification](rapport/images/02-modification.png) |

| Confirmation de suppression | Message apres suppression |
| --- | --- |
| ![Confirmation de suppression](rapport/images/03-confirmation-suppression.png) | ![Message apres suppression](rapport/images/04-suppression-reussie.png) |

## Structure du projet

```text
tp6
|-- client
|   |-- public
|   |   `-- hero-users.png
|   |-- src
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |   `-- style.css
|   `-- index.html
|-- rapport
|   |-- images
|   |-- rapport.tex
|   `-- rapport.pdf
|-- scripts
|   `-- capture-report-images.mjs
|-- server
|   `-- index.js
|-- database.sql
|-- package.json
`-- README.md
```

## Routes API

Afficher tous les utilisateurs :

```text
GET /api/utilisateurs
```

Afficher un utilisateur :

```text
GET /api/utilisateurs/:id
```

Ajouter un utilisateur :

```text
POST /api/utilisateurs
```

Modifier un utilisateur :

```text
PUT /api/utilisateurs/:id
```

Supprimer un utilisateur :

```text
DELETE /api/utilisateurs/:id
```

## Rapport

Le rapport LaTeX se trouve dans :

```text
rapport/rapport.tex
```

Le fichier PDF genere se trouve dans :

```text
rapport/rapport.pdf
```

Les images utilisees dans le rapport se trouvent dans :

```text
rapport/images
```

## Auteur

Projet TP Express.js + React.js + MySQL.
