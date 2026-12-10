# Cours Complet : Comprendre, Modifier et Déployer ton Portfolio React + Firebase

Bienvenue Carlos ! Ce guide a été rédigé spécialement pour toi afin que tu puisses **travailler en toute autonomie (même hors ligne)**, modifier ton portfolio quand tu le souhaites, comprendre la différence entre **HTML/CSS/JS classique et React**, comparer **Firebase et Supabase**, et publier ton site sur **GitHub → Vercel → Nom de domaine personnalisé**.

---

## Table des matières

1. [Les outils à installer sur ton ordinateur](#1-les-outils-à-installer-sur-ton-ordinateur)
2. [Démarrer et tester le projet hors ligne](#2-démarrer-et-tester-le-projet-hors-ligne)
3. [Passer de HTML / CSS / JS à React + Tailwind + TypeScript](#3-passer-de-html--css--js-à-react--tailwind--typescript)
4. [Cartographie des fichiers de ton portfolio](#4-cartographie-des-fichiers-de-ton-portfolio)
5. [Comment modifier tes textes, photos, couleurs ou ajouter ton 5e service](#5-comment-modifier-tes-textes-photos-couleurs-ou-ajouter-ton-5e-service)
6. [Firebase vs Supabase : le tableau d'équivalence complet](#6-firebase-vs-supabase--le-tableau-déquivalence-complet)
7. [Recevoir aussi une alerte e-mail via EmailJS (optionnel)](#7-recevoir-aussi-une-alerte-e-mail-via-emailjs-optionnel)
8. [Déployer sur GitHub et Vercel étape par étape](#8-déployer-sur-github-et-vercel-étape-par-étape)
9. [Configurer ton nom de domaine + activer Google Sign-In en production](#9-configurer-ton-nom-de-domaine--activer-google-sign-in-en-production)
10. [Fiches de révision rapide (erreurs courantes & commandes)](#10-fiches-de-révision-rapide)

---

## 1. Les outils à installer sur ton ordinateur

Pour ouvrir, modifier et compiler ce projet sur ton PC sans connexion permanente :

1. **Node.js (version LTS — Long Term Support)**
   - Site officiel : [https://nodejs.org](https://nodejs.org)
   - *À quoi ça sert ?* Node.js contient **npm** (le gestionnaire qui télécharge React, Tailwind, Firebase, etc.) et permet de lancer le serveur local Vite.
   - Vérification dans le terminal :
     ```bash
     node -v
     npm -v
     ```
2. **Visual Studio Code (VS Code)**
   - Site officiel : [https://code.visualstudio.com](https://code.visualstudio.com)
   - Extensions recommandées dans VS Code :
     - **Tailwind CSS IntelliSense** (autocomplétion des classes CSS)
     - **ES7+ React/Redux/React-Native snippets**
     - **Prettier - Code formatter**
3. **Git**
   - Site officiel : [https://git-scm.com](https://git-scm.com)
   - *À quoi ça sert ?* Enregistrer l'historique de tes modifications et envoyer ton code sur **GitHub**.

---

## 2. Démarrer et tester le projet hors ligne

Une fois le dossier du projet téléchargé sur ton ordinateur :

1. Ouvre le dossier dans **VS Code** (`Fichier > Ouvrir le dossier...`).
2. Ouvre le terminal intégré de VS Code (`Ctrl + ù` ou menu `Terminal > Nouveau terminal`).
3. **Une seule fois (avec internet)** pour installer les bibliothèques dans `node_modules/` :
   ```bash
   npm install
   ```
   *(Ensuite, tant que tu n'ajoutes pas de nouveau package, tu peux coder et prévisualiser **100% hors ligne** sur `http://localhost:3000` ! Seules les polices Google Fonts / icônes CDN de `index.html` utilisent les polices système en secours hors connexion.)*
4. **Lancer le site en local :**
   ```bash
   npm run dev
   ```
   Ouvre ensuite `http://localhost:3000` dans ton navigateur. Chaque sauvegarde (`Ctrl + S`) met à jour le site.
5. **Vérifier qu'il n'y a aucune erreur TypeScript et préparer le dossier de production :**
   ```bash
   npm run lint
   npm run build
   ```

---

## 3. Passer de HTML / CSS / JS à React + Tailwind + TypeScript

Tu sais déjà coder en **HTML, CSS et JavaScript**. Voici la traduction exacte vers React :

### A. HTML → JSX (des composants réutilisables)
En HTML classique, tu avais 8 fichiers `.html` avec le même `<header>` et le même `<footer>` copiés-collés partout.  
En **React**, on crée **un seul fichier** `Navbar.tsx` et **un seul fichier** `Footer.tsx`, et on les assemble dans `App.tsx`.

**Comparaison directe :**
- En HTML :
  ```html
  <button class="btn-violet" onclick="ouvrirEnveloppe()">Ouvrir</button>
  ```
- En React (JSX) :
  ```tsx
  <button className="px-4 py-2 rounded-xl bg-[#6d4aff] text-white" onClick={ouvrirEnveloppe}>
    Ouvrir
  </button>
  ```
  *Différences principales à retenir :*
  1. `class=` devient `className=`
  2. `onclick="..."` devient `onClick={maFonction}`
  3. On utilise `{variable}` pour afficher une variable JavaScript directement dans le HTML.

### B. JavaScript DOM → `useState` et `useEffect`
En JS classique, tu faisais `document.getElementById('compteur').innerText = count`.  
En React, tu ne touches jamais au DOM à la main. Tu déclares une **variable d'état (`useState`)** et React met à jour l'écran automatiquement dès que la valeur change :

```tsx
const [ongletActif, setOngletActif] = useState('web');

// Pour changer la valeur au clic :
<button onClick={() => setOngletActif('tunnel')}>Tunnels</button>
```

Et `useEffect` sert à exécuter une action au chargement de la page (par exemple charger tes projets depuis Firebase) :
```tsx
useEffect(() => {
  fetchPublicProjects().then((liste) => setProjects(liste));
}, []); // [] signifie : exécuter une seule fois au chargement
```

### C. CSS classique → Tailwind CSS v4
Au lieu d'avoir `index.css`, `services.css`, `blog.css`, etc., **Tailwind** applique le style directement via de courtes classes utilitaires dans `className` :
- `p-6` = `padding: 24px;`
- `mt-4` = `margin-top: 16px;`
- `flex items-center justify-between` = Flexbox aligné
- `grid grid-cols-1 md:grid-cols-3 gap-6` = 1 colonne sur mobile, 3 colonnes sur écran moyen/desktop
- `bg-white dark:bg-[#13131f]` = fond blanc en mode clair, fond sombre `#13131f` en mode sombre !

### D. TypeScript (`.ts` / `.tsx`)
TypeScript est simplement du JavaScript avec des **vérifications de types** (définies dans `src/types/portfolio.ts`). Si tu fais une faute de frappe dans `project.title` (ex. `project.titl`), VS Code et `npm run lint` te préviennent immédiatement avant même de mettre le site en ligne.

---

## 4. Cartographie des fichiers de ton portfolio

Voici où se trouve chaque élément important :

```text
/
├── index.html                  → Balises SEO <title>, <meta>, polices Google (Space Grotesk, Inter, Dancing Script)
├── vercel.json                 → Indispensable pour que /admin, /blog, /services fonctionnent sur Vercel
├── firebase-applet-config.json → Identifiants publics de ton projet Firebase Firestore
├── firestore.rules             → Règles de sécurité de la base de données
├── .env.example                → Modèle des variables d'environnement optionnelles (EmailJS)
└── src/
    ├── index.css               → Palette violet clair/sombre, polices, animation marquee
    ├── types/portfolio.ts      → Structure des objets (ServiceItem, ProjectItem, ArticleItem...)
    ├── data/defaultData.ts     → Tes textes de base, profil, FAQ, parcours et données de démarrage
    ├── lib/
    │   ├── firebase.ts         → Connexion Firebase Auth & Firestore
    │   └── portfolioApi.ts     → TOUTES les fonctions qui lisent/écrivent dans la base de données
    ├── context/
    │   ├── ThemeContext.tsx    → Gestion du mode Clair / Sombre (sauvegardé dans localStorage)
    │   └── AuthContext.tsx     → Connexion Google Admin (autorise uniquement kouyecarlos@gmail.com)
    ├── components/
    │   ├── Navbar.tsx          → Barre de navigation supérieure + menu mobile
    │   ├── Footer.tsx          → Pied de page (double-clic discret sur © pour ouvrir /admin)
    │   ├── FloatingActions.tsx → Boutons flottants (Thème clair/sombre, Haut de page, WhatsApp)
    │   ├── ServiceEnvelopes.tsx→ Tes enveloppes animées par service qui s'ouvrent sur les projets
    │   └── AnalyticsCharts.tsx → Graphiques SVG de visites et demandes dans l'Admin
    ├── pages/
    │   ├── HomePage.tsx        → Page d'accueil complète
    │   ├── ServicesPage.tsx    → Page Services détaillée
    │   ├── OffresPage.tsx      → Page Tarifs FCFA par catégorie
    │   ├── RealisationsPage.tsx→ Page Enveloppes & Galeries projets
    │   ├── ProjetPage.tsx      → Étude de cas complète d'un projet (/realisations/:id)
    │   ├── BlogPage.tsx        → Articles + Newsletter Firestore
    │   ├── ArticlePage.tsx     → Lecture d'un article + partage social
    │   ├── ContactPage.tsx     → Formulaire relié à Firestore + coordonnées
    │   └── AdminPage.tsx       → Ton tableau de bord complet (/admin)
    └── App.tsx                 → Routeur SPA reliant toutes les pages
```

---

## 5. Comment modifier tes textes, photos, couleurs ou ajouter ton 5e service

### Option A — Sans toucher au code (recommandée) via `/admin`
1. Accède directement à `/admin` dans la barre d'adresse (ou fais un double-clic discret sur `© 2026` dans le pied de page). Aucun bouton « Admin » n'est affiché aux visiteurs.
2. Connecte-toi avec ton compte Google `kouyecarlos@gmail.com`.
3. La toute première fois, clique sur **« Initialiser les données par défaut »** en haut à droite pour remplir ta base Firestore avec tes 4 services, 7 projets, 5 articles et 12 offres.
4. Ensuite, depuis les onglets **Services**, **Réalisations**, **Articles Blog** et **Offres & Tarifs**, tu peux :
   - **Ajouter ton 5e service** (il apparaîtra automatiquement sur l'Accueil, sur `/services`, dans le formulaire de `/contact`, et obtiendra sa propre **enveloppe** dans `/realisations` !).
   - Ajouter de nouveaux projets avec lien live et captures.
   - Lire les messages clients, noter ton suivi et voir tes graphiques de visites.

### Option B — Directement dans le code (hors ligne)
- **Changer ton numéro WhatsApp, e-mail ou horaires** : modifie `OWNER_PROFILE` au début de `src/data/defaultData.ts`.
- **Changer tes photos (dont ta photo PNG détourée du Hero)** : place ton image détourée dans `public/img/carlos-hero.png` puis remplace `HERO_PORTRAIT_IMG` dans `src/data/defaultData.ts` par `'/img/carlos-hero.png'`. Le Hero est déjà prévu sans boîte ni étiquette sur ton buste pour intégrer parfaitement un PNG transparent.
- **Ajuster les couleurs principales (violet / bleu / or)** : modifie les variables CSS dans `src/index.css` (`--accent-violet`, `--bg-canvas`, etc.).

---

## 6. Firebase vs Supabase : le tableau d'équivalence complet

Tu connais déjà **Supabase** (base PostgreSQL relationnelle), et ce portfolio utilise **Firebase Firestore** (base NoSQL orientée documents, configurée directement ici avec Google Auth). Les deux fonctionnent parfaitement sur **Vercel** sans serveur Node dédié.

Voici comment transposer tes réflexes Supabase vers Firebase :

| Concept | Dans **Supabase** | Dans **Firebase** (ton projet actuel) |
| :--- | :--- | :--- |
| **Type de base** | SQL / PostgreSQL (tables & lignes) | NoSQL / Firestore (collections & documents JSON) |
| **Table** | `services`, `projects`, `contact_messages` | **Collection** (`collection(db, 'projects')`) |
| **Ligne (Row)** | Un enregistrement SQL avec colonnes fixes | **Document** (`doc(db, 'projects', id)`) |
| **Lecture** | `supabase.from('projects').select('*')` | `getDocs(query(collection(db, 'projects'), limit(60)))` |
| **Insertion** | `supabase.from('contact_messages').insert({...})` | `setDoc(doc(db, 'contact_messages', id), {...})` |
| **Sécurité (RLS)** | Row Level Security (règles SQL `CREATE POLICY`) | Fichier **`firestore.rules`** (`allow read`, `allow write`) |
| **Authentification** | `supabase.auth.signInWithOAuth({ provider: 'google' })` | `signInWithPopup(auth, googleProvider)` |
| **Console Web** | App Supabase (`Table Editor`, `Auth`) | [Firebase Console](https://console.firebase.google.com) (`Firestore Database`, `Authentication`) |

> **Bonne pratique d'architecture :** Toutes tes requêtes base de données sont regroupées dans **un seul fichier** (`src/lib/portfolioApi.ts`). Tes composants graphiques (`HomePage`, `AdminPage`, `ContactPage`...) ne savent même pas comment la base fonctionne — si un jour tu veux migrer vers Supabase, il te suffira de réécrire les fonctions de `src/lib/portfolioApi.ts` sans refaire l'interface !

---

## 7. Recevoir aussi une alerte e-mail via EmailJS (optionnel)

Actuellement, chaque message envoyé sur `/contact` est **sauvegardé immédiatement dans Firestore** (visible dans ton Admin avec badge de notification).  
Si tu veux **en plus** recevoir un e-mail dans ta boîte Gmail à chaque nouveau message :

1. Crée un compte gratuit sur [https://www.emailjs.com](https://www.emailjs.com).
2. Récupère tes 3 identifiants (`Service ID`, `Template ID`, `Public Key`).
3. Dans **Vercel** (`Settings > Environment Variables`), ajoute ces 3 variables :
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
4. Redéploie sur Vercel : `src/lib/portfolioApi.ts` est déjà programmé pour envoyer l'alerte EmailJS automatiquement dès que ces 3 variables existent !

---

## 8. Déployer sur GitHub et Vercel étape par étape

Ce projet est une **Single Page Application (SPA)** 100% compatible avec l'hébergement gratuit de Vercel.

### Étape 1 : Envoyer le code sur GitHub
Dans ton terminal (dans le dossier du projet) :
```bash
git init
git add .
git commit -m "Refonte portfolio Carlos Kouye React + Firebase"
git branch -M main
git remote add origin https://github.com/TON_COMPTE/mon-portfolio.git
git push -u origin main
```
*(Vérifie dans `.gitignore` que `node_modules` et `.env` ne sont jamais envoyés sur GitHub.)*

### Étape 2 : Déployer sur Vercel
1. Va sur [https://vercel.com](https://vercel.com) et connecte-toi avec ton compte GitHub.
2. Clique sur **Add New > Project** et sélectionne ton dépôt GitHub.
3. Vercel détecte **Vite** automatiquement :
   - **Framework Preset** : `Vite`
   - **Build Command** : `npm run build`
   - **Output Directory** : `dist`
4. Clique sur **Deploy**. En moins d'une minute, ton site est en ligne sur `https://ton-projet.vercel.app` !

> **Pourquoi `vercel.json` est déjà présent ?**  
> Sans lui, rafraîchir la page `/admin` ou `/realisations` sur Vercel afficherait une erreur 404. Le fichier `vercel.json` redirige toutes les routes vers `index.html` pour que le routeur React prenne le relais proprement.

---

## 9. Configurer ton nom de domaine + activer Google Sign-In en production

### Ajouter ton nom de domaine sur Vercel
1. Dans ton projet Vercel, va dans **Settings > Domains**.
2. Saisis ton nom de domaine (ex. `carloskouye.com`) et suis les instructions DNS (enregistrement `A` ou `CNAME` chez ton registraire).

### Étape OBLIGATOIRE pour que `/admin` fonctionne sur Vercel et sur ton domaine
Par sécurité, Firebase bloque la connexion Google sur les domaines inconnus (`auth/unauthorized-domain`). Dès que tu as ton lien Vercel (ou ton nom de domaine) :
1. Ouvre la [Console Firebase](https://console.firebase.google.com) et sélectionne ton projet (`velvety-beacon-bdrm3`).
2. Va dans **Authentication > Settings > Authorized domains**.
3. Clique sur **Add domain** et ajoute :
   - `ton-projet.vercel.app`
   - puis plus tard `carloskouye.com` et `www.carloskouye.com`.

---

## 10. Fiches de révision rapide

### Commandes à connaître par cœur
- `npm install` : installe les dépendances après téléchargement du projet.
- `npm run dev` : lance le site sur `http://localhost:3000`.
- `npm run lint` : vérifie les erreurs TypeScript sans générer de build.
- `npm run build` : vérifie tout et génère le dossier final `dist/`.
- `git add . && git commit -m "Mise à jour" && git push` : met à jour GitHub et déclenche automatiquement un nouveau déploiement sur Vercel.

### En cas de problème fréquent
- **La connexion Google sur `/admin` affiche une erreur de domaine :** tu as oublié d'ajouter l'URL `.vercel.app` ou ton nom de domaine dans Firebase > Authentication > Authorized domains (Section 9).
- **Mes modifications dans `/admin` disent « permission denied » :** vérifie que tu es connecté avec `kouyecarlos@gmail.com` (et non une autre adresse Gmail) et que `firestore.rules` a bien été déployé.
- **Une page affiche 404 après rechargement sur Vercel :** vérifie que le fichier `vercel.json` est bien présent à la racine du dépôt GitHub.
