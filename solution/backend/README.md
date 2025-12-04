# Live Shopping Platform - Backend API

Backend API pour la plateforme de Live Shopping développée avec Node.js, Express, TypeScript, MongoDB et Redis.

## 📋 Table des Matières

- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Démarrage](#-démarrage)
- [Base de Données](#-base-de-données)
- [Documentation API](#-documentation-api)
- [Endpoints](#-endpoints)
- [Architecture](#-architecture)
- [Technologies](#-technologies-utilisées)
- [Dépannage](#-dépannage)

## 🔧 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** 18+ ([Télécharger](https://nodejs.org/))
- **npm** ou **yarn** (inclus avec Node.js)
- **MongoDB** (optionnel - peut être mocké)
- **Redis** (optionnel - peut être mocké)

### Installation de MongoDB et Redis

#### Option 1 : Docker (Recommandé)

```bash
# Créer un fichier docker-compose.yml à la racine du projet
docker-compose up -d
```

#### Option 2 : Installation Locale

**MongoDB :**
- **macOS** : `brew install mongodb-community`
- **Linux** : `sudo apt-get install mongodb`
- **Windows** : [Télécharger depuis MongoDB](https://www.mongodb.com/try/download/community)

**Redis :**
- **macOS** : `brew install redis`
- **Linux** : `sudo apt-get install redis-server`
- **Windows** : Utiliser WSL ou Docker

#### Option 3 : Installation Locale

Pour des instructions détaillées sur l'installation locale de MongoDB et Redis, consultez le fichier `SETUP_LOCAL.md` à la racine du projet.

## 📦 Installation

1. **Cloner ou naviguer vers le répertoire backend :**

```bash
cd solution/backend
```

2. **Installer les dépendances :**

```bash
npm install
```

3. **Vérifier l'installation :**

```bash
npm run build
```

## ⚙️ Configuration

### Variables d'Environnement

Créez un fichier `.env` à la racine du backend en copiant `.env.example` :

```bash
cp .env.example .env
```

Puis modifiez les valeurs selon votre environnement :

```env
# Server Configuration
PORT=5000
API_URL=http://localhost:5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/liveshopping

# Redis Configuration
REDIS_URL=redis://localhost:6379

# CORS Configuration
FRONTEND_URL=http://localhost:3000
```

### Explication des Variables

- **PORT** : Port sur lequel le serveur écoute (défaut: 5000)
- **API_URL** : URL de l'API utilisée pour la documentation Swagger
- **MONGODB_URI** : Chaîne de connexion MongoDB
  - Format : `mongodb://[host]:[port]/[database]`
  - Exemple local : `mongodb://localhost:27017/liveshopping`
  - Exemple avec authentification : `mongodb://user:password@localhost:27017/liveshopping?authSource=admin`
- **REDIS_URL** : Chaîne de connexion Redis
  - Format : `redis://[host]:[port]`
  - Exemple : `redis://localhost:6379`
  - **Note** : Redis est requis pour le cache et le rate limiting
- **FRONTEND_URL** : URL du frontend pour CORS et Socket.io
  - Doit correspondre à l'URL du frontend Next.js

### Configuration avec Docker

Si vous utilisez Docker Compose, utilisez ces valeurs :

```env
MONGODB_URI=mongodb://admin:password@localhost:27017/liveshopping?authSource=admin
REDIS_URL=redis://localhost:6379
```

## 🚀 Démarrage

### Mode Développement

```bash
npm run dev
```

Le serveur démarre avec le hot-reload activé. Les modifications sont automatiquement rechargées.

### Mode Production

```bash
# Compiler le TypeScript
npm run build

# Démarrer le serveur
npm start
```

### Vérification

Une fois le serveur démarré, vous devriez voir :

```
✅ MongoDB connected
✅ Redis connected
🚀 Server running on port 5000
```

Accédez à :
- **API** : http://localhost:5000
- **Health Check** : http://localhost:5000/health
- **Documentation Swagger** : http://localhost:5000/api-docs

## 🗄️ Base de Données

### Seed la Base de Données

Pour initialiser la base de données avec des données de test :

```bash
npm run seed
```

Cela créera :
- **3 événements live** avec différents statuts (ended, live, scheduled)
- **9 produits** répartis sur les événements
- **6 commandes** avec différents statuts

### Structure des Collections

#### LiveEvent
```typescript
{
  _id: ObjectId,
  title: string,
  status: 'scheduled' | 'live' | 'ended',
  startTime: Date,
  endTime?: Date,
  participants: Array<{
    sellerId: number,
    storeName: string,
    sellerName: string,
    status: 'active' | 'inactive'
  }>,
  productIds: number[],
  viewerCount: number,
  totalSales: number
}
```

#### Product
```typescript
{
  _id: ObjectId,
  productId: number,
  name: string,
  price: number,
  salePrice?: number,
  stock: number,
  liveEventId: ObjectId,
  sales: {
    total: number,
    count: number
  }
}
```

#### Order
```typescript
{
  _id: ObjectId,
  orderId: string,
  liveEventId: ObjectId,
  sellerId: number,
  userId: number,
  items: Array<{
    productId: number,
    quantity: number,
    price: number
  }>,
  total: number,
  status: 'pending' | 'completed' | 'cancelled',
  createdAt: Date
}
```

## 📚 Documentation API

### Accès à la Documentation

La documentation Swagger/OpenAPI est disponible à :

**http://localhost:5000/api-docs**

### Fonctionnalités

- **Exploration interactive** : Testez les endpoints directement depuis l'interface
- **Schémas de données** : Consultez les modèles de requêtes et réponses
- **Exemples** : Voir des exemples de requêtes pour chaque endpoint
- **Authentification** : (À implémenter si nécessaire)

## 🔌 Endpoints

### Product Features

Gestion des produits mis en avant dans les événements live.

#### Mettre en avant un produit
```http
POST /api/live-events/:eventId/products/:productId/feature
```

**Paramètres :**
- `eventId` : ID de l'événement live (ObjectId)
- `productId` : ID du produit (number)

**Réponse :**
```json
{
  "success": true,
  "message": "Product featured successfully",
  "data": {
    "productId": 123,
    "featuredAt": "2024-01-15T10:30:00Z"
  }
}
```

#### Retirer un produit de la mise en avant
```http
DELETE /api/live-events/:eventId/products/:productId/feature
```

**Paramètres :**
- `eventId` : ID de l'événement live
- `productId` : ID du produit

**Réponse :**
```json
{
  "success": true,
  "message": "Product unfeatured successfully"
}
```

#### Récupérer le produit mis en avant
```http
GET /api/live-events/:eventId/products/featured
```

**Paramètres :**
- `eventId` : ID de l'événement live

**Réponse :**
```json
{
  "success": true,
  "data": {
    "productId": 123,
    "name": "Produit Exemple",
    "price": 99.99,
    "salePrice": 79.99,
    "featuredAt": "2024-01-15T10:30:00Z"
  }
}
```

### Statistics

#### Statistiques d'un événement live
```http
GET /api/live-events/:eventId/stats
```

**Paramètres :**
- `eventId` : ID de l'événement live

**Réponse :**
```json
{
  "success": true,
  "data": {
    "totalViewers": 150,
    "totalSales": 1250.50,
    "totalProducts": 9,
    "participants": [
      {
        "sellerId": 1001,
        "sales": 750.25
      }
    ]
  }
}
```

**Cache :** Les statistiques sont mises en cache pendant 1 minute.

### Admin

#### Statistiques de rate limiting
```http
GET /api/admin/rate-limit/stats
```

**Réponse :**
```json
{
  "success": true,
  "data": {
    "totalRequests": 1250,
    "blockedIPs": 3,
    "violations": 15,
    "topIPs": [
      {
        "ip": "192.168.1.1",
        "requests": 250
      }
    ]
  }
}
```

### Health Check

```http
GET /health
```

**Réponse :**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 3600
}
```

## 🏗️ Architecture

### Structure du Projet

```
backend/
├── src/
│   ├── config/          # Configuration (database, redis, swagger)
│   ├── controllers/      # Contrôleurs (logique de requête/réponse)
│   ├── middleware/       # Middlewares (rate limiting, validation)
│   ├── models/          # Modèles Mongoose
│   ├── routes/          # Définition des routes
│   ├── services/        # Logique métier
│   ├── socket/          # Handlers Socket.io
│   ├── scripts/         # Scripts utilitaires (seed, etc.)
│   ├── types/           # Types TypeScript
│   └── server.ts        # Point d'entrée
├── .env.example         # Exemple de configuration
├── package.json
└── tsconfig.json
```

### Flux de Données

1. **Requête HTTP** → Route → Middleware (rate limiting, validation)
2. **Controller** → Service (logique métier)
3. **Service** → Model (base de données) / Redis (cache)
4. **Service** → Socket.io (notifications temps réel)
5. **Controller** → Réponse HTTP

### Cache Strategy

- **Produits featured** : Cache Redis de 5 minutes
- **Statistiques** : Cache Redis de 1 minute
- **Rate limiting** : Stockage en Redis avec TTL

### Rate Limiting

Le système de rate limiting utilise 3 niveaux :

- **Strict** : 10 requêtes/minute (endpoints sensibles)
- **Normal** : 60 requêtes/minute (endpoints standards)
- **Loose** : 200 requêtes/minute (endpoints publics)

Après 5 violations dans une fenêtre de 15 minutes, l'IP est bloquée pendant 30 minutes.

## 🔧 Technologies Utilisées

- **Express** : Framework web pour Node.js
- **TypeScript** : Typage statique pour JavaScript
- **MongoDB + Mongoose** : Base de données NoSQL et ODM
- **Redis** : Cache et rate limiting
- **Socket.io** : Communication temps réel (WebSockets)
- **Joi** : Validation des schémas de données
- **Swagger/OpenAPI** : Documentation API interactive
- **Helmet** : Sécurité HTTP
- **CORS** : Gestion des requêtes cross-origin

## 🐛 Dépannage

### Problèmes de Connexion MongoDB

**Erreur :** `MongoServerError: connection refused`

**Solutions :**
1. Vérifier que MongoDB est démarré : `mongosh mongodb://localhost:27017`
2. Vérifier l'URI dans `.env`
3. Utiliser le mode mock : `USE_MOCK_DB=true` (si implémenté)

### Problèmes de Connexion Redis

**Erreur :** `Redis connection error`

**Solutions :**
1. Vérifier que Redis est démarré : `redis-cli ping` (devrait répondre `PONG`)
2. Vérifier l'URL dans `.env` : `REDIS_URL=redis://localhost:6379`
3. Vérifier que Redis est accessible sur le port 6379
4. Si vous utilisez Docker, vérifier que le conteneur Redis est en cours d'exécution : `docker ps`

### Port Déjà Utilisé

**Erreur :** `EADDRINUSE: address already in use`

**Solutions :**
1. Changer le port dans `.env` : `PORT=5001`
2. Arrêter le processus utilisant le port :
   ```bash
   # Windows
   netstat -ano | findstr :5000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -ti:5000 | xargs kill
   ```

### Erreurs TypeScript

**Erreur :** `Cannot find module` ou erreurs de types

**Solutions :**
1. Réinstaller les dépendances : `rm -rf node_modules && npm install`
2. Vérifier `tsconfig.json`
3. Recompiler : `npm run build`

### Socket.io ne fonctionne pas

**Vérifications :**
1. Vérifier que `FRONTEND_URL` correspond à l'URL du frontend
2. Vérifier les CORS dans `server.ts`
3. Vérifier la connexion côté client

## 📝 Notes Importantes

- **Redis Requis** : Redis est requis pour le cache et le rate limiting. Assurez-vous que Redis est installé et en cours d'exécution avant de démarrer le serveur.
- **Cache** : Les produits featured et les statistiques sont mis en cache pour améliorer les performances.
- **Notifications** : Les événements Socket.io sont émis automatiquement lors des actions (feature/unfeature, nouvelles commandes, etc.).
- **Rate Limiting** : Le rate limiting est actif par défaut. Les headers HTTP standards sont inclus dans les réponses.

## 🚀 Prochaines Étapes

- [ ] Ajouter l'authentification JWT
- [ ] Implémenter les tests unitaires et d'intégration
- [ ] Ajouter la pagination pour les endpoints de liste
- [ ] Implémenter la recherche avancée
- [ ] Ajouter les webhooks pour les événements externes

## 📞 Support

Pour toute question ou problème, consultez :
- La documentation Swagger : http://localhost:5000/api-docs
- Le fichier `SETUP_LOCAL.md` à la racine du projet
- Les logs du serveur pour plus de détails

