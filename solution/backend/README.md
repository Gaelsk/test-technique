# Live Shopping Platform - Backend API

Backend API pour la plateforme de Live Shopping développée avec Node.js, Express, TypeScript, MongoDB et Redis.

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+ 
- MongoDB (local ou distant)
- Redis (local ou mock)

### Installation

```bash
npm install
```

### Configuration

Créez un fichier `.env` à la racine du backend :

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/liveshopping
REDIS_URL=redis://localhost:6379
USE_MOCK_REDIS=false
FRONTEND_URL=http://localhost:3001
```

### Lancement

```bash
# Mode développement
npm run dev

# Mode production
npm run build
npm start
```

## 📚 Documentation API

La documentation Swagger/OpenAPI est disponible à :

**http://localhost:3000/api-docs**

Vous pouvez y trouver :
- Tous les endpoints disponibles
- Les schémas de données
- Les exemples de requêtes/réponses
- Tester les endpoints directement depuis l'interface

## 🔌 Endpoints Principaux

### Product Features
- `POST /api/live-events/:eventId/products/:productId/feature` - Mettre en avant un produit
- `DELETE /api/live-events/:eventId/products/:productId/feature` - Retirer un produit de la mise en avant
- `GET /api/live-events/:eventId/products/featured` - Récupérer le produit mis en avant

### Statistics
- `GET /api/live-events/:eventId/stats` - Statistiques d'un événement live

### Admin
- `GET /api/admin/rate-limit/stats` - Statistiques de rate limiting

### Health
- `GET /health` - Health check

## 🗄️ Base de Données

### Seed la base de données

```bash
npm run seed
```

Cela créera :
- 3 événements live (ended, live, scheduled)
- 9 produits répartis sur les événements
- 6 commandes avec différents statuts

## 🔧 Technologies Utilisées

- **Express** - Framework web
- **TypeScript** - Typage statique
- **MongoDB + Mongoose** - Base de données
- **Redis** - Cache et rate limiting
- **Socket.io** - Communication temps réel
- **Joi** - Validation des données
- **Swagger/OpenAPI** - Documentation API

## 📝 Notes

- Le rate limiting utilise Redis (ou mock Redis si `USE_MOCK_REDIS=true`)
- Les notifications temps réel sont émises via Socket.io
- Le cache Redis est utilisé pour les produits featured (5 min) et les stats (1 min)


