# Argent Bank

Application web de la banque Argent Bank : page d'accueil, connexion, page profil réservée à l'utilisateur connecté et modification de son nom.

Le dépôt contient le back-end fourni par OpenClassrooms (dossier `server/`) et le front-end en React (dossier `frontend/`). Projet réalisé dans le cadre du parcours Développeur Web d'OpenClassrooms.

## Technologies

- Front-end : React 19 avec Vite, Redux Toolkit, React Router, Sass, PropTypes
- Back-end (fourni) : Node.js, Express, MongoDB, JWT

## Organisation du dépôt

```
frontend/   application React
server/     API fournie (routes /api/v1/user/...)
designs/    maquettes HTML/CSS et wireframes d'origine
swagger.yaml  documentation de l'API existante
```

## Lancer le back-end

Le back-end demande Node.js 12 et MongoDB. Deux façons de le lancer.

### Avec Node 12 et MongoDB installés

```bash
npm install
npm run dev:server
```

Puis, dans un second terminal, une fois le serveur lancé :

```bash
npm run populate-db
```

### Avec Docker

Sur un Mac récent (puce Apple), le paquet `bcrypt` du back-end ne s'installe pas avec les versions actuelles de Node. Docker permet de lancer le serveur avec Node 12 sans rien installer d'autre :

```bash
docker network create argentbank-net
docker run -d --name argentbank-mongo --network argentbank-net mongo:4.4
docker run -d --name argentbank-api --platform linux/amd64 --network argentbank-net \
  -p 3001:3001 -e DATABASE_URL=mongodb://argentbank-mongo/argentBankDB \
  -v "$PWD":/app -v /app/node_modules -w /app node:12 sh -c "npm ci && npm run server"
```

Attendre le message `Database successfully connected` (`docker logs argentbank-api`), puis remplir la base :

```bash
docker exec argentbank-api npm run populate-db
```

Les fois suivantes, `docker start argentbank-mongo argentbank-api` suffit.

Dans les deux cas, l'API répond sur http://localhost:3001 et sa documentation est sur http://localhost:3001/api-docs.

### Comptes de test

| Prénom | Nom | E-mail | Mot de passe |
|---|---|---|---|
| Tony | Stark | tony@stark.com | password123 |
| Steve | Rogers | steve@rogers.com | password456 |

## Lancer le front-end

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

L'application s'ouvre à l'adresse affichée dans le terminal (par défaut http://localhost:5173).

| Variable (.env) | Rôle | Valeur par défaut |
|---|---|---|
| `VITE_API_URL` | Adresse de l'API | `http://localhost:3001/api/v1` |

### Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Version de production dans `dist/` |
| `npm run preview` | Sert la version de production en local |
| `npm run lint` | Vérifie le code avec oxlint |

### Organisation du code

```
src/
  pages/       Home, Login, Profile, NotFound
  components/  Layout, Header, Footer, ProtectedRoute, Account, FeatureItem, EditNameForm
  services/    apiClient.js (fetch), userService.js (routes de l'API), tokenStorage.js
  store/       store.js, authSlice.js (connexion), userSlice.js (profil)
  styles/      variables Sass et styles globaux
  assets/      logo et images
```

## Fonctionnement

- Pages : `/` (accueil), `/login` (connexion), `/profile` (profil, réservé aux utilisateurs connectés). Une autre adresse affiche une page 404.
- À la connexion, l'API renvoie un token JWT. Il est gardé dans le store Redux et dans le navigateur : `localStorage` si « Remember me » est cochée, `sessionStorage` sinon. Un rechargement de la page ne déconnecte donc pas.
- Les routes protégées de l'API reçoivent le token dans l'en-tête `Authorization: Bearer <token>`. Si l'API répond 401 (token expiré ou invalide), l'utilisateur est déconnecté.
- La déconnexion efface le token du store et du navigateur (l'API n'a pas de route de déconnexion).
- Les comptes bancaires de la page profil sont des données d'exemple écrites dans le code : l'API n'a pas encore de route pour les comptes.

## Suivi

L'avancement est suivi avec les Issues du dépôt (#1 à #6), créées à partir des modèles de `.github/ISSUE_TEMPLATE`.
