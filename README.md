# Rustine
 
Application de prise de rendez-vous pour un atelier de réparation.
 
- **Front** : Vue 3, Vue Router, TypeScript, Tailwind CSS, Vite
- **Back** : Fastify, TypeScript, Zod, JWT, bcrypt
- **Données** : fichiers JSON (`back/data/`)
 
## Lancer le projet
 
### Avec Docker
 
Créer un fichier `.env` à la racine :
 
```env
JWT_SECRET=remplacer-par-une-longue-chaine-aleatoire
```
 
Puis lancer :
 
```sh
docker compose up --build
```
 
L'application est disponible sur http://localhost:8080.
 
### En local (développement)
 
Prérequis : Node.js 22.18+ (branche 22) ou 24.12+.
 
Terminal 1, l'API (port 3000) :
 
```sh
cd back
npm install
npm run dev
```
 
Terminal 2, le front, depuis la racine :
 
```sh
npm install
npm run dev
```
 
L'application est disponible sur http://localhost:5173.
 
## Comptes de démo
 
| Rôle | Email | Mot de passe |
|---|---|---|
| Mécanicien | `mecano@gmail.com` | `test1234` |
| Responsable | `responsable@gmail.com` | `test1234` |
 
La page « Inscription » permet aussi de créer un compte, avec un mot de passe de 8 caractères minimum. Tout nouveau compte a le rôle « mécanicien ». Pour créer un compte avec le rôle « responsable », il faut modifier manuellement le nom du role dans /back/data/users.json où uniquement mécanicien et responsable sont acceptés.
 
## Ce qui est fait
 
### Prise de rendez-vous (sans compte)
 
- Formulaire : nom, prénom, email, date, créneau et prestation
- Créneaux proposés : 9 h, 10 h, 11 h, 14 h, 15 h, 16 h et 17 h
- 3 rendez-vous maximum par créneau, un créneau complet n'est plus proposé
 
### Authentification
 
- Inscription, connexion et déconnexion
- Mots de passe hachés avec bcrypt
- Session par jeton JWT valable 1 heure
- Page d'administration réservée aux utilisateurs connectés
 
### Administration
 
- Liste des rendez-vous d'une date, triés par créneau
- Filtre par créneau
 
### API
 
| Méthode | Route | Accès | Rôle |
|---|---|---|---|
| POST | `/auth/register` | public | Créer un compte |
| POST | `/auth/login` | public | Obtenir un jeton |
| GET | `/auth/me` | connecté | Utilisateur courant |
| GET | `/rdv?date=AAAA-MM-JJ` | connecté | Rendez-vous d'une date |
| GET | `/rdv/creneaux?date=AAAA-MM-JJ` | public | Créneaux disponibles |
| POST | `/rdv` | public | Prendre un rendez-vous |
 
## Ce qui manque
 
 - Gestion des prestations (table qui liste les prestations, que les mécaniciens et responsables peuvent remplir avec leurs prestations et utilisables dans le formulaire)
 - Gestion des stocks par le responsable, uniquement accessible pour lui (route protégée)
 
