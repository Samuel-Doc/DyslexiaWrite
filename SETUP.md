# 🚀 Configuration de DyslexiaWrite avec Supabase

## 1. Configurer Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Dans le dashboard, allez à **SQL Editor**
4. Copiez et exécutez le contenu du fichier `supabase-schema.sql`

## 2. Variables d'environnement déjà configurées ✅

Les variables d'environnement sont déjà configurées dans `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=https://iqhiphmnswynqyyckctp.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlxaGlwaG1uc3d5bnF5eWNrY3RwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ2MDg4MzIsImV4cCI6MjA5MDE4NDgzMn0._FJpFlQ5M8_kQvdm0RUob9UpjfPftObthunh1IckmLE
```

## 3. Lancer l'application

```bash
npm run dev
```

## 4. Fonctionnalités disponibles

### 🔐 **Authentification**
- Inscription gratuite
- Connexion sécurisée
- Déconnexion

### 📝 **Gestion des documents**
- Création illimitée de documents
- Auto-save toutes les 2 secondes
- Historique avec dates
- Suppression de documents

### 🎨 **Interface style Gemini**
- Sidebar moderne et responsive
- Animations fluides
- Design adaptatif mobile/desktop

### 💾 **Sauvegarde automatique**
- Indicateur "Enregistrement..."
- Confirmation "Enregistré"
- Sauvegarde sur Supabase

### 🤖 **Fonctionnalités IA**
- Correction orthographique
- Simplification de texte
- Génération automatique de titres

## 5. Structure de la base de données

La table `documents` contient :
- `id` : UUID unique
- `user_id` : ID de l'utilisateur (RLS activé)
- `title` : Titre du document
- `content` : Contenu du texte
- `created_at` : Date de création
- `updated_at` : Dernière modification

## 6. Sécurité

- ✅ **RLS (Row Level Security)** activé
- ✅ Chaque utilisateur ne voit que ses documents
- ✅ Authentification Supabase sécurisée
- ✅ Clés API configurées

---

**L'application est prête à être utilisée !** 🎉
