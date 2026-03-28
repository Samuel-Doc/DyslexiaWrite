# 🚀 Déploiement sur Vercel

## 📋 Instructions

### 1. **Créer un compte Vercel**
- Allez sur [vercel.com](https://vercel.com)
- Créez un compte gratuit avec GitHub

### 2. **Connecter votre repository GitHub**
- Importez votre repository DyslexiaWrite
- Vercel détectera automatiquement Next.js

### 3. **Configurer les variables d'environnement**
Dans le dashboard Vercel → Settings → Environment Variables, ajoutez :

```
NEXT_PUBLIC_APP_URL=https://votre-domaine.vercel.app
NEXT_PUBLIC_SUPABASE_URL=https://iqhiphmnswynqyyckctp.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxaGlwaG1uc3d5bnF5eWNrY3RwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MDg4MzIsImV4cCI6MjA5MDE4NDgzMn0.YOUR_ANON_KEY
STRIPE_SECRET_KEY=sk_test_YOUR_STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxaGlwaG1uc3d5bnF5eWNrY3RwIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDYwODgzMiwiZXhwIjoyMDkwMTg0ODMyfQ.YOUR_SERVICE_ROLE_KEY
```

### 4. **Configurer le webhook Stripe**
- Allez dans votre dashboard Stripe → Webhooks
- Ajoutez l'URL : `https://votre-domaine.vercel.app/api/webhook/stripe`
- Sélectionnez les événements : `checkout.session.completed`

### 5. **Déployer**
- Push votre code sur GitHub
- Vercel déploiera automatiquement
- Votre site sera accessible sur `votre-domaine.vercel.app`

## ✅ Fonctionnalités supportées sur Vercel

- ✅ **Pages Next.js** (App Router)
- ✅ **API Routes** (Stripe webhook)
- ✅ **Authentification Supabase**
- ✅ **Paiements Stripe**
- ✅ **Base de données Supabase**

## 🎯 URL après déploiement

- **Site principal :** `https://votre-domaine.vercel.app`
- **Paiements :** `https://votre-domaine.vercel.app/pricing`
- **API :** `https://votre-domaine.vercel.app/api/*`

## 🚨 Important

- Ne jamais partager vos clés secrètes
- Le `.env.local` ne sera pas uploadé sur Vercel
- Utilisez les variables d'environnement Vercel
