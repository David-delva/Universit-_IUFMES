# Health & Education University - Portail Universitaire

Portail universitaire moderne et sécurisé pour la gestion des programmes de santé.

## 🏗️ Stack Technique

### Backend
- **Runtime**: Node.js + Express + TypeScript
- **Base de données**: MySQL + mysql2
- **Authentification**: JWT (HttpOnly Cookies)
- **Sécurité**: Bcrypt, Helmet, CORS
- **Validation**: Zod

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icônes**: Lucide React
- **Formulaires**: React Hook Form + Zod
- **HTTP Client**: Axios

## 📦 Installation

### Prérequis
- Node.js 18+ 
- MySQL 8+
- npm ou yarn

### 1. Cloner et installer les dépendances

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configuration de la base de données

Créez une base de données MySQL :

```bash
mysql -u root -p < backend/database/schema.sql
mysql -u root -p < backend/database/seed.sql
```

Configurez le fichier `backend/.env` :

```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=
DB_NAME=health_university
JWT_SECRET=your-super-secret-jwt-key-change-in-production
FRONTEND_URL=http://localhost:3000
```

### 3. Lancer les serveurs

**Terminal 1 - Backend** :
```bash
cd backend
npm run dev
```
Le backend démarre sur `http://localhost:5000`

**Terminal 2 - Frontend** :
```bash
cd frontend
npm run dev
```
Le frontend démarre sur `http://localhost:3000`

## 🔐 Identifiants Admin par défaut

- **Email**: `admin@healthuniversity.edu`
- **Mot de passe**: `Admin@2024`

⚠️ **Changez ces identifiants en production !**

## 📁 Structure du projet

```
health-education-university/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Logique métier
│   │   ├── middlewares/      # Auth, validation
│   │   ├── routes/           # Routes API
│   │   ├── types/            # Types et schémas Zod
│   │   ├── utils/            # DB connection
│   │   └── app.ts            # Point d'entrée Express
│   ├── database/
│   │   ├── schema.sql        # Structure BDD
│   │   └── seed.sql          # Données initiales
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/              # Pages Next.js (App Router)
│   │   ├── components/       # Composants React
│   │   ├── lib/              # Utilitaires (API, utils)
│   │   └── types/            # Types TypeScript
│   └── package.json
└── README.md
```

## 🚀 Scripts disponibles

### Backend
```bash
npm run dev    # Développement avec hot-reload
npm run build  # Build TypeScript
npm run start  # Production
```

### Frontend
```bash
npm run dev    # Développement
npm run build  # Build production
npm run start  # Serveur production
npm run lint   # Linter ESLint
```

## 🎨 Palette de couleurs

- **Bleu Profond** : `primary-700` (#004080)
- **Vert Menthe** : `accent-500` (#FFC300)
- **Blanc** : Fond principal

## 🔒 Sécurité

- ✅ Mots de passe hachés avec Bcrypt (10 rounds)
- ✅ JWT stockés dans HttpOnly Cookies
- ✅ Validation des entrées (Zod)
- ✅ Helmet.js pour les headers HTTP
- ✅ CORS configuré
- ✅ Protection des routes admin

## 📡 API Endpoints

### Authentification
- `POST /api/auth/login` - Connexion admin
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/me` - Utilisateur connecté (protégé)

### Programmes
- `GET /api/programs` - Liste des programmes
- `GET /api/programs/:slug` - Détails d'un programme

### Contact
- `POST /api/contact` - Envoyer un message
- `GET /api/contact` - Liste des messages (admin)
- `PATCH /api/contact/:id` - Modifier le statut (admin)

### Actualités (News)
- `GET /api/news` - Liste des actualités publiées
- `GET /api/news/:slug` - Détails d'une actualité
- `GET /api/news/admin/all` - Liste complète (admin)
- `POST /api/news` - Créer une actualité (admin)
- `PUT /api/news/:id` - Modifier une actualité (admin)
- `DELETE /api/news/:id` - Supprimer une actualité (admin)

## 🌐 Déploiement Production

### Backend
1. Créer une base MySQL distante
2. Configurer les variables d'environnement
3. Exécuter les scripts SQL
4. Build : `npm run build`
5. Start : `npm start`

### Frontend (Vercel recommandé)
1. Connecter le repo GitHub
2. Configurer `NEXT_PUBLIC_API_URL` avec l'URL backend
3. Deploy automatique

## 📰 Système d'Actualités

Gestion professionnelle des actualités sans toucher au code !

### Fonctionnalités
- ✅ Interface admin complète (`/admin/news`)
- ✅ Page publique des actualités (`/actualites`)
- ✅ 6 catégories (Général, Académique, Événements, Recherche, Admissions, Partenariats)
- ✅ Statuts (Brouillon, Publié, Archivé)
- ✅ Upload d'images via URL
- ✅ Génération automatique de slug SEO
- ✅ Filtrage par catégorie

## 📝 Licence

Projet éducatif - Health & Education University © 2024