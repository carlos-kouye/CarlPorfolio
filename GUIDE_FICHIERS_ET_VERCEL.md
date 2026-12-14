# Guide Pratique : Comprendre `vercel.json`, tous les fichiers du projet et le circuit GitHub → Vercel

Ce deuxième guide complète `GUIDE_COURS_PORTFOLIO.md`. Il t'explique **pourquoi il y a autant de fichiers** à la racine de ton dépôt GitHub, **ce que fait exactement `vercel.json`**, comment la mise à jour automatique (**réplication**) fonctionne entre **AI Studio / VS Code → GitHub → Vercel**, et comment on a résolu l'erreur **404 Vercel + page blanche GitHub Pages**.

---

## 1. Le principe de réplication : comment ton site se met à jour

Quand tu travaillais en HTML/CSS/JS classique, tu envoyais directement `index.html` sur un hébergeur et le navigateur l'affichait tel quel.

Avec **React + TypeScript + Tailwind + Vite**, ton navigateur ne sait pas lire les fichiers `.tsx` directement : il faut d'abord **transformer** (compiler) tout le dossier `src/` en 1 fichier `index.html` + 1 fichier `.js` + 1 fichier `.css` optimisés dans un dossier caché appelé `dist/`.

Voici la chaîne complète (le « pipeline ») :

```text
[1. Ton code source]       →   [2. GitHub]            →   [3. Vercel (l'usine)]          →   [4. Visiteurs]
AI Studio ou VS Code           Stocke tes fichiers        Lit package.json & vercel.json       Reçoivent le site
(fichiers .tsx, .ts, .css)     sur la branche main        Lance "npm run build" → crée dist/   rapide depuis dist/
```

**Comment se fait la réplication ?**
1. Dès que tu cliques sur **Push / Synchroniser** vers GitHub (ou que tu fais `git push` depuis VS Code), GitHub reçoit les nouveaux fichiers sur `main`.
2. **Vercel surveille ton dépôt GitHub en permanence.** Dès qu'un nouveau commit arrive sur `main`, Vercel démarre automatiquement une nouvelle compilation (`npm run build`), remplace l'ancien dossier `dist/` par le nouveau, et met ton lien `.vercel.app` à jour en ~30 secondes **sans rien faire d'autre**.
3. En revanche, **AI Studio et GitHub ne se synchronisent pas tous seuls** : si un fichier est modifié ici, il faut toujours cliquer sur le bouton de synchronisation GitHub pour l'envoyer, puis Vercel se met à jour tout seul derrière.

---

## 2. Comprendre `vercel.json` ligne par ligne

Voici le contenu complet de ton fichier `vercel.json` et le rôle exact de chaque ligne :

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

- **`$schema`** : aide ton éditeur (VS Code) à vérifier qu'il n'y a pas d'erreur de syntaxe dans le fichier.
- **`"framework": "vite"`** : dit clairement à Vercel *« Ce projet n'est pas un site HTML statique, c'est une application Vite »*.
- **`"buildCommand": "npm run build"`** : commande exécutée par le serveur Vercel pour fabriquer le site final (`vite build`).
- **`"outputDirectory": "dist"`** : **ligne cruciale !** Elle indique à Vercel que les fichiers à montrer au public se trouvent dans le dossier `dist/` (et non à la racine ou dans `public/`).
- **`"rewrites"` (`/(.*)` → `/index.html`)** : dans une application React (SPA), il n'existe physiquement qu'un seul fichier `dist/index.html`. Les pages `/services`, `/realisations`, `/admin` sont gérées par JavaScript côté navigateur. Sans `rewrites`, si quelqu'un tape directement `ton-site.vercel.app/services` ou rafraîchit la page, Vercel chercherait un fichier `services.html` inexistant et renverrait une **erreur 404**. Grâce à `rewrites`, Vercel renvoie toujours `/index.html` qui laisse React afficher la bonne page.

---

## 3. Le rôle de chaque fichier à la racine (et quoi modifier)

### 🟢 Zone A : Les fichiers pour personnaliser ton site
- **`index.html`** : la coquille HTML de départ. C'est ici que tu changes le `<title>`, la description SEO (`<meta name="description">`), les favicons ou les polices Google Fonts (*Space Grotesk*, *Inter*, *Cormorant Garamond*).
- **`src/data/translations.ts`** : **tous les textes du site en français et en anglais** (badge du Hero, titre animé, phrases défilantes, section À propos, titres des pages, footer).
- **`src/data/defaultData.ts`** : ton numéro WhatsApp, ton e-mail, ton parcours, tes compétences, tes sous-catégories Design IA et les données de démarrage si la base est vide.
- **`src/index.css`** & **`src/main.tsx`** : tes couleurs globales (noir, blanc, violet, or), la police élégante `.font-graceful`, les animations (`heroDezoom`) et l'import global Font Awesome.
- **`src/pages/*` et `src/components/*`** : la disposition responsive (`sm:`, `md:`, `lg:`, `clamp()`) de chaque section (Navbar, Hero, Enveloppes, `ProjectSpotlightDeck`, `PageHeader`, Footer, Admin…).
- **`public/`** : dossier copié tel quel à la racine du site final (utile pour tes images `/assets/...`, les favicons `/favicon-*.png` ou ton CV en PDF).

### 🟡 Zone B : Les fichiers de construction et configuration
- **`package.json`** : la « carte d'identité » du projet. Il liste les outils installés (`react`, `firebase`, `lucide-react`, `tailwindcss`, `vite`...) et les commandes (`npm run dev`, `npm run build`, `npm run lint`). Tu ne le modifies à la main que si tu ajoutes/retires une bibliothèque via `npm install ...`.
- **`vite.config.ts`** : la configuration du moteur **Vite** qui compile le code et copie `src/assets/` dans `dist/`.
- **`vercel.json`** : les instructions de publication pour **Vercel** (expliquées en Section 2).
- **`tsconfig.json`** : les règles de vérification **TypeScript** (pour détecter les erreurs de code avant la mise en ligne).
- **`.gitignore`** : la liste des dossiers lourds ou secrets à **ne jamais envoyer sur GitHub** (`node_modules/`, `dist/`, `.env`).
- **`.env.example`** : modèle montrant les variables d'environnement optionnelles (ex. EmailJS) que tu peux copier dans Vercel (*Settings → Environment Variables*).

### 🔴 Zone C : Les fichiers Firebase, sécurité & verrouillage (à ne pas supprimer)
- **`firebase-applet-config.json`** : les identifiants publics de connexion à ton projet Firebase (`velvety-beacon-bdrm3`) pour lire/écrire les projets, messages et articles.
- **`firestore.rules`** : le « pare-feu » de ta base de données. Il autorise tout le monde à *lire* le portfolio public et à *envoyer* un message de contact, mais bloque toute modification/suppression si l'utilisateur n'est pas connecté avec `kouyecarlos@gmail.com`.
- **`firebase-blueprint.json`**, **`firestore.rules.test.ts`**, **`security_spec.md`** : documentation technique et tests automatisés des règles de sécurité Firebase.
- **`eslint.config.mjs`** : vérifications automatiques de qualité de code.
- **`bun.lock`** : fige les versions exactes des bibliothèques installées pour que la compilation sur Vercel soit identique à celle en local.
- **`metadata.json`** : titre et description utilisés par l'environnement AI Studio.

---

## 4. Retour d'expérience (à partager) : comment on a réglé la page blanche GitHub Pages & le 404 Vercel

Si tu veux en faire un post LinkedIn ou un article sur ton blog, voici l'explication claire de ce qui s'est passé :

1. **Pourquoi GitHub Pages affichait une page blanche :**
   GitHub Pages (en mode branche simple) sert les fichiers bruts sans étape de compilation. Comme `index.html` appelle `<script type="module" src="/src/main.tsx">`, le navigateur ne sait pas interpréter le TypeScript/JSX brut, et le sous-chemin `/CarlPorfolio/` casse les chemins absolus `/src/...`. Résultat : écran blanc.
   *Leçon :* Pour une app **React + Vite**, GitHub sert à héberger le code source ; il faut un hébergeur capable de lancer `npm run build` (comme **Vercel**), ou configurer un workflow GitHub Actions dédié.

2. **Pourquoi Vercel affichait une erreur `404: NOT_FOUND` au début :**
   Le dépôt contenait déjà un dossier `public/` (pour les images) et un premier `vercel.json` qui ne précisait pas encore `framework: "vite"`, `buildCommand: "npm run build"` et `outputDirectory: "dist"`. Quand Vercel ne sait pas qu'il doit servir `dist/` (ou qu'un ancien déploiement pointe avant la bonne config), il cherche `index.html` à la racine ou dans `public/` — où il n'existe pas — et renvoie `404: NOT_FOUND`.

3. **La solution en 2 étapes :**
   - Ajouter explicitement `"framework": "vite"`, `"buildCommand": "npm run build"` et `"outputDirectory": "dist"` dans `vercel.json` (en plus de `"rewrites"` pour les routes SPA).
   - Synchroniser le dépôt GitHub, puis relancer un déploiement sur Vercel : Vercel compile alors `src/` dans `dist/index.html` et le site s'affiche immédiatement.

---

## 5. Supabase vs Firebase & Comment relier ta base Supabase

### Pourquoi vois-tu encore des fichiers Firebase dans le projet ?
- **Dans AI Studio (aperçu ici)** : Firebase (`firebase-applet-config.json`) a été configuré au départ pour que l’aperçu fonctionne immédiatement sans rien installer.
- **Sur ton vrai site (Vercel)** : la connexion Google Firebase affichait `auth/unauthorized-domain` car le domaine Vercel n’était pas autorisé dans le projet Firebase géré par AI Studio. De plus, tu voulais voir tes tables SQL visuellement et te connecter avec un **e-mail + mot de passe**.
- **Résultat** : dès que tu renseignes `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` dans Vercel (ou en local), **Firebase est totalement désactivé** et tout passe à 100 % par **ton propre projet Supabase**.

### Pourquoi Supabase affiche parfois « Project ... is paused » ?
Sur le **plan gratuit (`FREE`)**, Supabase met automatiquement un projet en veille si la base ne reçoit **aucune requête pendant environ 7 jours consécutifs**.
- **Tes données ne sont pas perdues** : tout reste sauvegardé (tables, comptes, données).
- **Pour le réactiver** : clique simplement sur le bouton **`Resume project`** sur cet écran et attends 1 à 2 minutes. Les menus *Table Editor*, *SQL Editor* et *Authentication* redeviendront actifs.

### Comment relier tes tables Supabase pour que tout fonctionne (étape par étape)
1. **Créer les tables** : dans Supabase → **SQL Editor → New Query**, colle tout le fichier `supabase_setup.sql` et clique sur **Run**. Vérifie dans **Table Editor** que tes 7 tables (`services`, `projects`, `articles`, `offers`, `contact_messages`, `site_visits`, `newsletter_subscribers`) apparaissent.
2. **Créer ton accès Admin (E-mail + Mot de passe)** :
   - Va dans **Authentication → Providers → Email** et désactive **Allow new users to sign up** (pour empêcher les visiteurs de créer un compte).
   - Va dans **Authentication → Users → Add user → Create new user**, entre ton e-mail et le mot de passe de ton choix, et coche **Auto Confirm User**.
3. **Récupérer tes 2 clés Supabase** :
   - Va dans **Project Settings** (tout en bas à gauche) → **API** (ou clique sur **Connect** en haut).
   - Copie le **Project URL** (`https://xxxx.supabase.co`) et la clé publique **anon public** (`eyJ...`).
4. **Relier au code / à Vercel** :
   - **Sur Vercel** : va dans ton projet Vercel → **Settings → Environment Variables**, ajoute :
     - `VITE_SUPABASE_URL` = ton *Project URL*
     - `VITE_SUPABASE_ANON_KEY` = ta clé *anon public*
     Puis clique sur **Deployments → Redeploy** (ou fais un nouveau push GitHub).
   - **En local (VS Code)** : crée un fichier `.env.local` à la racine avec ces deux mêmes lignes (`.env.local` est ignoré par `.gitignore`, il ne sera pas envoyé sur GitHub).
5. **Remplir tes tables en 1 clic** : ouvre `https://ton-site.vercel.app/admin`, connecte-toi avec ton e-mail + mot de passe, puis clique sur **Initialiser les données par défaut**. Toutes tes tables Supabase se remplissent automatiquement !

