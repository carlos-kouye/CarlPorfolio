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
11. [L'animation de chargement 3D (`SignatureLoader.tsx`) expliquée pas à pas](#11-lanimation-de-chargement-3d-signatureloadertsx-expliquée-pas-à-pas)
12. [Architecture Backend & Haute Disponibilité : API, Serveurs, Bases de données, Réplication & Cache](#12-architecture-backend--haute-disponibilité--api-serveurs-bases-de-données-réplication--cache)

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
├── index.html                  → Balises SEO <title>, <meta>, polices Google (Space Grotesk, Inter, Cormorant Garamond, JetBrains Mono)
├── vercel.json                 → Indispensable pour que /admin, /blog, /services fonctionnent sur Vercel
├── firebase-applet-config.json → Identifiants publics de ton projet Firebase Firestore
├── firestore.rules             → Règles de sécurité de la base de données
├── supabase_setup.sql          → Script SQL complet des 7 tables Supabase (avec colonne gallery JSONB)
├── .env.example                → Modèle des variables d'environnement optionnelles (Supabase, EmailJS)
└── src/
    ├── main.tsx                → Point d'entrée React + import global de Font Awesome (@fortawesome/fontawesome-free)
    ├── index.css               → Palette clair/sombre (--bg-canvas, --accent-violet...), polices (.font-graceful), animations (@keyframes heroDezoom)
    ├── types/portfolio.ts      → Structure des objets (ServiceItem, ProjectItem avec gallery[], ArticleItem...)
    ├── data/
    │   ├── defaultData.ts      → Profil (WhatsApp, e-mail), FAQ, parcours, sous-catégories Design IA et données par défaut
    │   └── translations.ts     → TOUS les textes statiques FR/EN (Hero, phrases animées, À propos, Services, Offres, Footer...)
    ├── lib/
    │   ├── firebase.ts         → Connexion Firebase Auth & Firestore
    │   ├── supabase.ts         → Connexion client Supabase
    │   └── portfolioApi.ts     → TOUTES les fonctions qui lisent/écrivent dans la base de données (Supabase ou Firebase)
    ├── context/
    │   ├── ThemeContext.tsx    → Gestion du mode Clair / Sombre (sauvegardé dans localStorage)
    │   ├── LanguageContext.tsx → Gestion du changement de langue FR / EN
    │   └── AuthContext.tsx     → Connexion Admin (Supabase e-mail/mot de passe ou Google Firebase)
    ├── components/
    │   ├── SignatureLoader.tsx → Écran d'intro 3D (stylo qui chute, rebondit et signe « Le Pionnier Digital »)
    │   ├── Navbar.tsx          → Barre de navigation supérieure + menu mobile
    │   ├── Footer.tsx          → Pied de page (double-clic discret sur © pour ouvrir /admin)
    │   ├── FloatingActions.tsx → Boutons flottants (Haut de page, WhatsApp)
    │   ├── PageHeader.tsx      → En-tête réutilisable des sous-pages (Services, Offres, Réalisations, Blog, Contact)
    │   ├── ScrollReveal.tsx    → Animation fluide à l'apparition lors du défilement (scroll)
    │   ├── ProjectSpotlightDeck.tsx → Accordéon dynamique des 5 projets phares (horizontal desktop, vertical mobile/tablette)
    │   ├── ServiceEnvelopes.tsx→ Enveloppes animées, filtres sous-catégories, carrousel & visionneuse Lightbox zoomable
    │   └── AnalyticsCharts.tsx → Graphiques SVG de visites et demandes dans l'Admin
    ├── pages/
    │   ├── HomePage.tsx        → Page d'accueil complète (Hero adaptatif clair/sombre, À propos, Services, Compétences, Parcours, FAQ)
    │   ├── ServicesPage.tsx    → Page Services détaillée + méthode de travail
    │   ├── OffresPage.tsx      → Page Tarifs FCFA par catégorie (responsive 1 / 2 / 3 colonnes)
    │   ├── RealisationsPage.tsx→ Page Enveloppes & Catalogue filtrable
    │   ├── ProjetPage.tsx      → Étude de cas complète d'un projet (/realisations/:id) + galerie zoomable
    │   ├── BlogPage.tsx        → Articles + Newsletter
    │   ├── ArticlePage.tsx     → Lecture d'un article + partage social
    │   ├── ContactPage.tsx     → Formulaire + coordonnées
    │   └── AdminPage.tsx       → Ton tableau de bord complet (/admin) avec upload multi-photos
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

### Option B — Directement dans le code (textes, responsive, style)

#### 1. Modifier tes textes, titres et phrases animées (FR / EN)
- **`src/data/translations.ts`** :
  - `fr.hero` / `en.hero` : modifie le badge (`eyebrow`), la 1re ligne du titre (`headlineLead`), le mot de liaison (`headlineConnector`), la liste qui défile automatiquement (`animatedServices`), la description (`desc`) et les boutons.
  - `fr.about` / `en.about` : modifie le titre et les paragraphes de la section **À propos** (`titleStart`, `titleAccent`, `p1Body`, `p2`).
- **`src/data/defaultData.ts`** :
  - `OWNER_PROFILE` : numéro WhatsApp, e-mail, localisation.
  - `HERO_PORTRAIT_IMG` : chemin vers ton portrait PNG détouré (dans `public/assets/...`).
  - `DESIGN_SUBCATEGORIES` : liste des sous-catégories affichées dans le dossier Design & IA.

#### 2. Modifier la disposition et le responsive (Mobile / Tablette / Desktop)
Dans Tailwind CSS, les préfixes contrôlent chaque taille d'écran :
- **Sans préfixe** : s'applique sur **tous les téléphones** à partir de `320px` (mobile d'abord).
- **`min-[380px]:`** / **`sm:`** (`≥ 640px`) : grands téléphones et petites tablettes.
- **`md:`** (`≥ 768px`) : **tablettes** (iPad portrait, Galaxy Tab…).
- **`lg:`** (`≥ 1024px`) : **ordinateurs portables & desktop**.
- **`clamp(min, vw, max)`** : adapte automatiquement la taille d'un texte selon la largeur exacte de l'écran du téléphone.

**Où retoucher chaque zone visuelle :**
- **`src/pages/HomePage.tsx`** :
  - **Hero mobile & desktop** : le fond clair/sombre, la position de la photo mobile sous la navbar (`top-16`), le badge Font Awesome (`fa-solid fa-signature`, `rounded-[30px]`), le titre animé (`text-[clamp(...)]`) et l'alignement du sous-titre (`text-center lg:text-left`).
  - **À propos & Parcours** : titres centrés sur mobile (`text-center lg:text-left`) et paragraphes justifiés sur mobile (`text-justify lg:text-left`).
  - **Grilles tablettes/desktop** : `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` sur les sections Services, Compétences et Articles récents.
- **`src/components/ProjectSpotlightDeck.tsx`** : l'accordéon des 5 projets phares (horizontal sur `lg:` desktop, en colonne verticale sur mobile/tablette).
- **`src/components/ServiceEnvelopes.tsx`** : les 6 enveloppes de réalisations, les filtres de sous-catégories et la visionneuse plein écran zoomable.
- **`src/pages/OffresPage.tsx`** / **`ServicesPage.tsx`** / **`RealisationsPage.tsx`** / **`BlogPage.tsx`** : chaque page utilise `PageHeader` en plein écran (`min-h-[100svh]`) avec ses boutons de filtres ancrés en bas (`grid-cols-3` sur mobile pour afficher 3 boutons par ligne sans scroll horizontal, et en ligne centrée sur tablette/desktop).
- **`src/index.css`** & **`index.html`** : polices Google Fonts (`.font-graceful` utilise *Cormorant Garamond* italique), variables de couleurs (`--bg-canvas`, `--accent-violet`, `--accent-gold`) et animation du portrait mobile (`@keyframes heroDezoom`).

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

---

## 11. L'animation de chargement 3D (`SignatureLoader.tsx`) expliquée pas à pas

À l'ouverture du portfolio, une **scène d'intro sur fond noir pur** (`#050508`) s'affiche en **une seule passe fluide** pendant **3,4 secondes** au total (`src/components/SignatureLoader.tsx`), pendant que tes données Firestore/Supabase se chargent **en arrière-plan** (`src/App.tsx`).

### Comment fonctionne l'animation (chute, rebond, écriture pixelisée & ouverture) ?
1. **Chute du stylo 3D fin depuis le haut de l'écran + 3 rebonds :**
   - Le stylo 3D (`48px` sur mobile, `60px` sur desktop) démarre tout en haut de l'écran noir (`dropY = -45%`), tombe avec gravité (`easeIn`), puis **rebondit 3 fois** au centre (`-84px`, `-34px`, `-10px`) avec ondes d'impact et ombre dynamique.
   - Toute la trajectoire et la détection `prefers-reduced-motion` sont figées dans `useMemo` + `React.memo` pour ne **jamais se rejouer deux fois**.
2. **Typographie technologique pixelisée à grains dégradés (`Pixelify Sans`) :**
   - Le texte *« Le Pionnier Digital. »* utilise la police **`.font-pixel`** (`Pixelify Sans`, importée dans `index.html`) avec un dégradé **blanc → violet → or** découpé par une micro-trame de **grains de pixels de 3px** (`radial-gradient(#050508 1px, transparent 1px)`).
   - Le masque `clipPath` et la ligne dorée utilisent des animations continues monotones (`delay: 0.95s`, `duration: 1.4s`) synchronisées avec la course du stylo — l'écriture ne s'efface ni ne réapparaît jamais.
3. **Fermeture immédiate et ultra-discrète dès que le stylo termine :**
   - Dès que le stylo finit de tracer le point final et s'élève, tout l'écran noir s'évapore d'un seul bloc en fondu soyeux (`exit={{ opacity: 0, scale: 1.015 }}`) sans aucun bord ni coupure pour ouvrir aussitôt la page d'accueil.
   - **Accès direct `/admin`** : l'intro est automatiquement sautée sur l'administration, et le bouton discret **« Passer »** permet d'entrer tout de suite.

### Comment personnaliser l'animation ?
Dans `src/components/SignatureLoader.tsx` :
- **Durée totale avant l'ouverture :** lignes 8–9 (`ANIM_DURATION_S = 2.8` et `TOTAL_DURATION_MS = 3050`).
- **Texte signé :** lignes 269 (`Le Pionnier Digital.`) et 428 (`Carlos Kouye`).

---

## 12. Architecture Backend & Haute Disponibilité : API, Serveurs, Bases de données, Réplication & Cache

Suite au webinaire que tu as suivi, voici un **cours structuré de développeur web** qui explique exactement tout ce qui se passe « derrière » un site web lorsque le trafic passe de 10 visiteurs à 100 000 visiteurs par seconde — et comment ton portfolio gère déjà une partie de ces concepts.

### A. Le rôle des Serveurs, des API et de la Base de données (la base)
Sur le web moderne, un site professionnel est séparé en **3 couches** :

```text
[ Navigateur du visiteur (Frontend React) ]
                  │
                  ▼  Requête HTTP / HTTPS (JSON)
         [ Serveur / API Backend ]   ← Vérifie les droits, applique la logique métier
                  │
                  ▼  Requête SQL / NoSQL
         [ Base de données (BDD) ]   ← Stocke durablement projets, messages, comptes
```

1. **Le Frontend (Client) :** C'est ton code React (`src/`) qui s'exécute dans le navigateur de l'utilisateur. Il est beau et interactif, mais **on ne peut jamais lui faire confiance pour la sécurité** (n'importe qui peut ouvrir F12).
2. **L'API (Application Programming Interface) :** C'est la « serveuse du restaurant ». Le frontend lui demande `GET /projects` ou `POST /contact` ; l'API vérifie que la demande est valide et va chercher la réponse.
   - *Dans ton portfolio :* `src/lib/portfolioApi.ts` joue le rôle de client d'API vers **Firebase Firestore** (qui fournit automatiquement une API sécurisée protégée par `firestore.rules`).
3. **La Base de données (BDD) :** C'est l'entrepôt permanent (disque dur structuré). Même si le serveur redémarre, les données restent intactes.

---

### B. Quand un serveur sature : Multiplier les serveurs (Scalabilité horizontale)
Imagine que ton site passe à la télévision : **50 000 personnes** cliquent sur ton lien en même temps.
Si tu n'as qu'**un seul serveur**, son processeur (CPU) et sa mémoire (RAM) atteignent 100 % : le site rame ou affiche une erreur `503 Service Unavailable`.

**Comment fait-on pour éviter ça ?**
Au lieu d'acheter juste un ordinateur géant (ce qu'on appelle la *scalabilité verticale*, qui a vite une limite), on **multiplie / double les serveurs** (*scalabilité horizontale*).

Mais si tu as **Serveur 1**, **Serveur 2** et **Serveur 3**, comment le visiteur sait-il vers lequel aller ? Grâce à un **Load Balancer (Répartiteur de charge)** placé devant eux !

```text
                   ┌──► [ Serveur API 1 ] ──┐
[ Visiteurs ] ──► [ Load Balancer ]         ├──► [ Base de Données ]
                   └──► [ Serveur API 2 ] ──┘
```

**Points clés à retenir en tant que dev :**
- **Les 2 serveurs partagent la même base de données :** peu importe si la requête de Carlos arrive sur le Serveur 1 et la suivante sur le Serveur 2, les deux lisent et écrivent dans **la même base de données** derrière eux.
- **Serveurs « Stateless » (Sans état) :** pour pouvoir multiplier les serveurs librement, un serveur ne doit rien garder d'important uniquement dans sa propre RAM (ex. la session utilisateur est stockée dans un jeton **JWT** ou une base partagée, jamais juste en variable locale sur le Serveur 1).
- *Sur ton projet (Vercel + Firebase) :* tu n'as même pas à configurer ce Load Balancer à la main ! Vercel répartit automatiquement tes fichiers sur un réseau mondial, et Firebase augmente automatiquement sa capacité selon le nombre de visiteurs.

---

### C. Quand la base de données sature à son tour : La Réplication (Primary + Read Replicas)
Doubler les serveurs API ne suffit plus si les **2, 4 ou 10 serveurs API envoient tous des milliers de requêtes vers une seule base de données** : la BDD devient le goulot d'étranglement (*bottleneck*).

Or, sur 95 % des sites web (comme un portfolio, un blog ou un e-commerce), les visiteurs **lisent** beaucoup plus qu'ils n'**écrivent** (1 000 lectures de projets pour 1 nouveau message envoyé).

**La solution des grands systèmes : la Réplication de Base de Données !**

```text
                         (Écritures : INSERT / UPDATE)
[ Serveur API ] ────────────────────────────────────────► [ BDD Principale (Primary) ]
       │                                                             │
       │  (Lectures : SELECT)                                        │ Copie continue
       ├──────────────────────► [ Copie Lecture 1 (Read Replica) ] ◄─┤ (Réplication)
       └──────────────────────► [ Copie Lecture 2 (Read Replica) ] ◄─┘
```

1. **Base Principale (*Primary / Master*) :** reçoit toutes les **écritures** (créer un projet, envoyer un formulaire de contact, modifier un article) afin qu'il n'y ait jamais de conflit de version.
2. **Copies de lecture (*Read Replicas*) :** dès qu'une donnée est modifiée sur la Primary, elle est **copiée automatiquement** en quelques millisecondes vers une ou plusieurs bases secondaires. Les serveurs API envoient toutes les demandes de lecture (`SELECT` / `getDocs`) vers ces copies pour soulager la base principale.
3. **Bonus sécurité :** si la base principale tombe en panne, une des copies peut prendre le relais (*Failover*).

---

### D. Le Système de Cache : Répondre en quelques millisecondes sans déranger la BDD
Même avec des réplicas, interroger une base de données sur disque dur reste « lent » (ex. 50 à 200 ms) si **10 000 personnes demandent exactement la même page d'accueil au même moment**.

Le **Cache** est une **mémoire ultra-rapide (RAM)** placée **avant** le serveur ou **devant** la base de données pour stocker temporairement le résultat des demandes fréquentes.

**Le mécanisme exact lors d'une requête :**

```text
1. Visiteur demande la liste des projets
           │
           ▼
   [ Est-ce dans le CACHE ? ]
      ├── OUI ("Cache Hit" ⚡)  ──► Réponse immédiate en ~2-10 ms ! (La BDD ne travaille même pas)
      └── NON ("Cache Miss" 🔍) ──► Le serveur interroge la BDD (~80 ms)
                                         │
                                         ▼
                                    Stocke la réponse dans le CACHE (avec une durée de vie TTL)
                                         │
                                         ▼
                                    Renvoie la réponse au visiteur (le prochain aura un Cache Hit !)
```

**Vocabulaire pro à maîtriser :**
- **Cache Hit :** la donnée demandée est déjà dans le cache → réponse quasi instantanée.
- **Cache Miss :** la donnée n'y est pas encore (ou a expiré) → on va la chercher en BDD, puis on la met en cache pour les suivants.
- **TTL (*Time To Live*) :** la durée d'expiration du cache (ex. `60 secondes`, `5 minutes`, `1 heure`). Une fois le TTL expiré, le cache est rafraîchi pour éviter d'afficher de vieilles informations après que tu as modifié un projet dans `/admin`.
- **Invalidation du cache :** quand tu ajoutes/modifies un projet dans `/admin`, on peut aussi vider explicitement le cache pour que le changement soit visible tout de suite.

**Les 3 étages de Cache que tu croiseras dans ta carrière :**
1. **Cache Navigateur (`Cache-Control`, `localStorage`, IndexedDB) :** stocké directement sur le téléphone ou PC du visiteur.
   - *Dans ton portfolio :* ton thème (`ThemeContext`), ta langue (`LanguageContext`) et le cache hors-ligne intégré du SDK Firestore utilisent le stockage local du navigateur !
2. **CDN (*Content Delivery Network* — ex. Cloudflare, Vercel Edge Network) :** copie tes images, fichiers JS/CSS et pages sur des centaines de serveurs dans le monde (Abidjan/Paris/New York). Le visiteur télécharge le site depuis le serveur **géographiquement le plus proche** de lui.
3. **Cache Serveur en RAM (ex. **Redis** ou **Memcached**) :** une ultra-rapide base clé-valeur en mémoire vive devant PostgreSQL/MySQL pour stocker les résultats de requêtes API coûteuses ou les sessions utilisateurs.

> **Résumé mental en 4 phrases :**
> - **API + Serveur** = gère la logique et la sécurité entre le navigateur et la base.
> - **Load Balancer + plusieurs Serveurs** = répartit les visiteurs quand le trafic explose.
> - **Read Replicas (copies de BDD)** = soulage la base principale quand il y a énormément de lectures.
> - **Cache (Hit/Miss + TTL)** = garde en mémoire rapide ce qui vient d'être demandé pour répondre 10× à 50× plus vite dès le deuxième visiteur !
