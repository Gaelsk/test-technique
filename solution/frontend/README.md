# Live Shopping Platform - Frontend

Application frontend Next.js pour la plateforme de Live Shopping développée avec React, TypeScript et Tailwind CSS.

## 📋 Table des Matières

- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Démarrage](#-démarrage)
- [Structure du Projet](#-structure-du-projet)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies](#-technologies-utilisées)
- [Dépannage](#-dépannage)

## 🔧 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** 18+ ([Télécharger](https://nodejs.org/))
- **npm** ou **yarn** (inclus avec Node.js)
- **Backend API** en cours d'exécution (voir `../backend/README.md`)

## 📦 Installation

1. **Naviguer vers le répertoire frontend :**

```bash
cd solution/frontend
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

Créez un fichier `.env.local` à la racine du frontend en copiant `.env.example` :

```bash
cp .env.example .env.local
```

Puis modifiez les valeurs selon votre environnement :

```env
# Socket.IO Configuration
# URL of the backend server for WebSocket connections
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

### Explication des Variables

- **NEXT_PUBLIC_SOCKET_URL** : URL du serveur backend pour les connexions WebSocket
  - Doit correspondre à l'URL du backend (par défaut : `http://localhost:5000`)
  - Le préfixe `NEXT_PUBLIC_` est requis pour exposer la variable au client

### Configuration pour Production

Pour la production, créez un fichier `.env.production` :

```env
NEXT_PUBLIC_SOCKET_URL=https://api.votre-domaine.com
```

## 🚀 Démarrage

### Mode Développement

```bash
npm run dev
```

Le serveur de développement démarre sur **http://localhost:3000**

Le hot-reload est activé : les modifications sont automatiquement rechargées dans le navigateur.

### Mode Production

```bash
# Compiler l'application
npm run build

# Démarrer le serveur de production
npm start
```

Le serveur de production démarre sur **http://localhost:3000**

### Linting

```bash
npm run lint
```

## 📁 Structure du Projet

```
frontend/
├── app/                    # Pages Next.js (App Router)
│   ├── (dashboard)/       # Groupe de routes pour le dashboard
│   │   └── seller/        # Page dashboard vendeur
│   ├── api/               # API Routes Next.js
│   │   └── products/      # Route API pour les produits
│   ├── chat/              # Page de chat
│   ├── products/          # Page liste des produits
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── globals.css        # Styles globaux
├── components/            # Composants React réutilisables
│   ├── chat/             # Composants de chat
│   ├── dashboard/         # Composants de dashboard
│   ├── notifications/    # Composants de notifications
│   └── products/          # Composants de produits
├── hooks/                 # Hooks React personnalisés
│   ├── useChat.ts        # Hook pour le chat
│   ├── useNotifications.ts # Hook pour les notifications
│   ├── useProducts.ts    # Hook pour les produits
│   └── useSocket.ts      # Hook pour Socket.io
├── lib/                   # Utilitaires
│   ├── debounce.ts       # Fonction debounce
│   └── utils.ts          # Utilitaires généraux
├── types/                 # Types TypeScript
│   ├── chat.ts
│   ├── dashboard.ts
│   └── notifications.ts
├── public/                # Fichiers statiques
├── .env.example          # Exemple de configuration
├── next.config.js        # Configuration Next.js
├── tailwind.config.ts    # Configuration Tailwind CSS
└── package.json
```

## ✨ Fonctionnalités

### 🏠 Page d'Accueil

- Navigation vers les différentes sections de l'application
- Design moderne et responsive
- Interface en français

**Route :** `/`

### 💬 Chat en Temps Réel

Composant de chat amélioré avec :

- Messages en temps réel via Socket.io
- Système de réponses (reply) aux messages
- Indicateur de "typing..." quand un utilisateur tape
- Badge de messages non lus
- Auto-scroll vers le dernier message
- Filtrage des messages par utilisateur
- Réactions émojis sur les messages (👍, ❤️, 😂, 🔥)
- Mode sombre/clair
- Virtualisation pour les longues listes de messages

**Route :** `/chat`

### 📊 Dashboard Vendeur

Tableau de bord complet avec :

- Vue d'ensemble des statistiques (ventes totales, événements live, produits vendus)
- Graphique des ventes sur les 30 derniers jours (Recharts)
- Liste des événements live à venir
- Tableau des produits les plus vendus
- Section de notifications récentes
- Design responsive (mobile-first)

**Route :** `/seller` (ou `/dashboard/seller`)

### 📦 Liste des Produits

Page optimisée avec :

- Code splitting automatique
- Cache côté client (localStorage)
- Debouncing pour la recherche
- Lazy loading des images
- Virtualisation pour les grandes listes
- Filtres et tri

**Route :** `/products`

### 🔔 Centre de Notifications

Système de notifications en temps réel :

- Notifications en temps réel via Socket.io
- Groupement des notifications similaires
- Marquage comme lues
- Sauvegarde dans localStorage
- Badge avec nombre de notifications non lues
- Son optionnel pour les notifications importantes

**Composant :** `NotificationCenter`

## 🎨 Technologies Utilisées

### Core

- **Next.js 14** : Framework React avec App Router
- **React 18** : Bibliothèque UI
- **TypeScript** : Typage statique

### Styling

- **Tailwind CSS** : Framework CSS utility-first
- **Framer Motion** : Animations fluides

### Communication Temps Réel

- **Socket.io Client** : WebSockets pour la communication temps réel

### Visualisation de Données

- **Recharts** : Graphiques et visualisations

### Performance

- **react-window** : Virtualisation pour les grandes listes
- **date-fns** : Manipulation de dates

### Utilitaires

- **clsx** : Gestion conditionnelle des classes CSS
- **tailwind-merge** : Fusion intelligente des classes Tailwind

## 🔌 Intégration avec le Backend

### Socket.io

Le frontend se connecte au backend via Socket.io pour :

- Chat en temps réel
- Notifications en temps réel
- Événements live (product featured, nouvelles commandes, etc.)

**Configuration :** Définie dans `hooks/useSocket.ts`

### API Routes

Le frontend utilise des API Routes Next.js pour :

- Proxy vers le backend
- Cache côté serveur
- Optimisation des requêtes

**Exemple :** `/api/products` (route Next.js qui appelle le backend)

## 🐛 Dépannage

### Erreur de Connexion Socket.io

**Erreur :** `Socket connection error` ou `Connection refused`

**Solutions :**
1. Vérifier que le backend est démarré et accessible
2. Vérifier `NEXT_PUBLIC_SOCKET_URL` dans `.env.local`
3. Vérifier les CORS côté backend
4. Vérifier la console du navigateur pour plus de détails

### Erreurs de Build

**Erreur :** `Module not found` ou erreurs TypeScript

**Solutions :**
1. Réinstaller les dépendances : `rm -rf node_modules && npm install`
2. Vérifier `tsconfig.json`
3. Vérifier que tous les imports sont corrects
4. Nettoyer le cache : `rm -rf .next`

### Styles Tailwind ne s'appliquent pas

**Solutions :**
1. Vérifier `tailwind.config.ts`
2. Vérifier que `globals.css` importe Tailwind
3. Redémarrer le serveur de développement
4. Vérifier que les classes sont correctement écrites

### Port 3000 Déjà Utilisé

**Solutions :**
1. Changer le port :
   ```bash
   npm run dev -- -p 3001
   ```
2. Arrêter le processus utilisant le port :
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # macOS/Linux
   lsof -ti:3000 | xargs kill
   ```

### Problèmes de Performance

**Optimisations :**
1. Vérifier que le code splitting fonctionne
2. Utiliser `next/image` pour les images
3. Vérifier la virtualisation pour les grandes listes
4. Utiliser React DevTools Profiler pour identifier les problèmes

## 📝 Scripts Disponibles

```bash
# Développement
npm run dev          # Démarrer le serveur de développement

# Production
npm run build        # Compiler l'application pour la production
npm start            # Démarrer le serveur de production

# Qualité de Code
npm run lint         # Linter le code avec ESLint
```

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connecter votre repository GitHub à Vercel
2. Configurer les variables d'environnement dans Vercel
3. Déployer automatiquement

### Autres Plateformes

- **Netlify** : Supporte Next.js
- **Railway** : Déploiement simple
- **AWS Amplify** : Pour les projets AWS
- **Docker** : Containerisation personnalisée

### Variables d'Environnement en Production

N'oubliez pas de configurer :
- `NEXT_PUBLIC_SOCKET_URL` : URL du backend en production

## 🎯 Bonnes Pratiques

1. **Composants** : Créer des composants réutilisables et modulaires
2. **Hooks** : Extraire la logique dans des hooks personnalisés
3. **Types** : Utiliser TypeScript pour la sécurité des types
4. **Performance** : Utiliser `useMemo` et `useCallback` quand nécessaire
5. **Accessibilité** : Utiliser les attributs ARIA appropriés
6. **SEO** : Utiliser les métadonnées Next.js pour le SEO

## 📞 Support

Pour toute question ou problème :

1. Consulter la documentation Next.js : https://nextjs.org/docs
2. Vérifier les logs du serveur de développement
3. Vérifier la console du navigateur pour les erreurs
4. Consulter le README du backend pour la configuration de l'API

## 🚀 Prochaines Étapes

- [ ] Ajouter l'authentification utilisateur
- [ ] Implémenter les tests (Jest, React Testing Library)
- [ ] Ajouter le PWA (Progressive Web App)
- [ ] Optimiser les images avec next/image
- [ ] Ajouter le support multilingue (i18n)
- [ ] Implémenter le dark mode global

