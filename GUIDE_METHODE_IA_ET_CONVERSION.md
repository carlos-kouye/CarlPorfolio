# Guide Méthode : Construire un Site, SaaS ou Tunnel de Vente Qui Convertit (avec l’IA)

Ce guide rassemble toute la méthode de conception utilisée de bout en bout sur ce projet : **ce qu’il faut préparer avant d’écrire un seul prompt**, **comment briefer une IA comme un directeur technique et un marketeur**, **les prompts prêts à copier**, et **tout ce qui transforme un simple « joli site » en un outil rapide, visible sur Google et rentable**.

Tu peux t’appuyer directement sur ces sections pour tes propres projets clients ou pour rédiger des articles de blog et publications LinkedIn.

---

## Table des matières

1. [Pourquoi un « beau site » ne suffit jamais](#1-pourquoi-un-beau-site-ne-suffit-jamais)
2. [Ce qu’il faut préparer AVANT de parler à l’IA (le Kit de Départ)](#2-ce-quil-faut-préparer-avant-de-parler-à-lia)
3. [La structure gagnante : du premier écran jusqu’au passage à l’action](#3-la-structure-gagnante-du-premier-écran-au-cta)
4. [Comment prompter l’IA pour obtenir un vrai niveau studio / SaaS](#4-comment-prompter-lia-méthode-et-exemples-prêts)
   - [A. Prompt pour un site vitrine ou SaaS complet](#a-prompt-maître--site-vitrine-ou-saas-complet)
   - [B. Prompt pour un tunnel de vente haute conversion](#b-prompt-maître--tunnel-de-vente-haute-conversion)
   - [C. Prompt d’audit vitesse, mobile et SEO avant mise en ligne](#c-prompt-daudit-vitesse-mobile-et-seo)
5. [Les optimisations invisibles qui font toute la différence](#5-les-optimisations-invisibles-derrière-le-design)
6. [SEO : Site bien référencé vs Site sans référencement (et comment l’apprendre)](#6-seo--site-bien-référencé-vs-site-sans-référencement-et-comment-lapprendre)
7. [Checklist complète avant publication (à garder sous la main)](#7-checklist-complète-avant-publication)
8. [Idées d’articles & posts LinkedIn prêts à publier](#8-idées-darticles--posts-linkedin-prêts-à-publier)

---

## 1. Pourquoi un « beau site » ne suffit jamais

Demander à une IA : *« Crée-moi un beau site pour mon business »* donne presque toujours le même résultat générique : des couleurs fades, des textes vagues, des images trop lourdes (5 à 10 Mo chacune), aucun référencement Google et zéro parcours pensé pour transformer un visiteur en client.

Un site ou un tunnel professionnel repose sur **4 piliers indissociables** :

1. **Clarté du message (en 3 secondes)** : dès l’arrivée, le visiteur comprend *qui vous êtes*, *ce que vous résolvez*, *pour qui*, et *quel bouton cliquer*.
2. **Design intentionnel & rythme visuel** : hiérarchie typographique, contraste clair/sombre lisible, visuels cadrés comme une réalisation cinéma ou un magazine éditorial, jamais de surcharge.
3. **Vitesse & expérience mobile** : images compressées, chargement prioritaire du haut de page, boutons confortables au pouce, zéro blocage sur connexion 3G/4G.
4. **Infrastructure réelle** : SEO (`sitemap.xml`, `robots.txt`, OpenGraph pour WhatsApp/LinkedIn), base de données sécurisée (RLS + permissions SQL strictes), et espace d’administration autonome.

---

## 2. Ce qu’il faut préparer AVANT de parler à l’IA

Plus ton dossier de départ est précis, plus le résultat de l’IA est sur mesure dès la première version. Prépare ces **7 éléments** avant de lancer la génération :

### 1. L’objectif unique et la cible
- Qui visite la page ? (ex. *entrepreneurs francophones au Bénin et en Afrique de l’Ouest*, *coachs sportifs*, *PME*).
- Quelle est l’action n°1 attendue ? (*demander un devis*, *réserver un appel*, *acheter un pack*, *s’inscrire à un webinaire*).

### 2. L’identité visuelle & le style de cadrage (la « direction artistique »)
Ne dis pas seulement « fais quelque chose de moderne ». Donne une **ambiance précise**, comme un réalisateur décrit une scène de cinéma :
- **Palette 60 / 30 / 10** : 60 % fond neutre (ex. blanc cassé `#f9f8f6` et noir profond `#09090d`), 30 % surfaces/cartes, 10 % couleur d’accent (ex. violet électrique `#7c3aed` + touche or `#f5b042` pour les résultats clés).
- **Typographie** : une police expressive pour les titres + une police ultra-lisible pour le texte + une police monospace pour les chiffres.
- **Cadrage des écrans** : précise si le héros d’accueil doit remplir tout l’écran initial, et si les pages internes (Services, Offres, Catalogue, Blog) doivent laisser apparaître les boutons de filtres dès le premier regard sans masquer tout l’écran.

### 3. Tes vrais médias (compressés)
- Portrait détouré, captures de vrais projets, logo vectoriel ou PNG transparent adapté fond clair & fond noir, favicon.
- *Règle d’or* : compresser chaque photo sous **150–400 Ko** avant ou pendant l’intégration (jamais de PNG de 10 Mo sur mobile !).

### 4. L’architecture des données & l’autonomie
- Quelles données doivent pouvoir changer sans toucher au code ? (services, projets, articles, offres tarifaires, messages clients, statistiques de visite).
- Quel mode de connexion pour l’admin ? (E-mail + mot de passe verrouillé, sans inscription publique ouverte aux visiteurs).

### 5. La structure des textes (Copywriting)
- Liste tes **services exacts dans l’ordre**, tes **preuves chiffrées réelles** (ex. `5+ projets livrés`, `48h délai moyen`), tes **témoignages ou résultats**, et ta **FAQ** (les vraies objections des clients).

### 6. Les contraintes techniques & d’hébergement
- Stack souhaitée (ex. React + Vite + Tailwind CSS + Supabase).
- Déploiement prévu (ex. GitHub + Vercel avec routage SPA `vercel.json`).

### 7. Les exigences SEO & partage
- Titre Google (< 60 caractères), description (120–160 caractères), image d’aperçu réseaux sociaux **1200×630** (`og:image`), `robots.txt` et `sitemap.xml`.

---

## 3. La structure gagnante : du premier écran au CTA

### Sur un site / portfolio / SaaS
1. **Barre de navigation épurée (3 zones)** : Logo + Nom | 4 à 5 liens maximum sur une ligne | 1 seul bouton d’action principal (Contact / Démarrer).
2. **Héros (au-dessus de la ligne de flottaison)** :
   - Promesse claire + sous-titre concret + 2 boutons max (Action principale + Découvrir les preuves) + 3 indicateurs clés + un visuel fort.
3. **Bande de crédibilité** : outils maîtrisés, logos partenaires ou preuve sociale immédiate.
4. **Problème / À propos + Services** : cartes aérées numérotées, bénéfices concrets (pas juste une liste technique).
5. **Preuves & Réalisations** : cas concrets classés par catégorie, avec problème rencontré → solution → résultat chiffré.
6. **Méthode de travail en 4 étapes** : rassure sur les délais et le sérieux.
7. **FAQ + Appel à l’action final** : lève les derniers freins (prix, délais, paiement) juste avant le bouton de contact.

### Sur un Tunnel de Vente (Landing Page de conversion)
1. **Accroche orientée résultat + promesse chiffrée** (sans menu distrayant en haut).
2. **Pour qui c’est fait / Pour qui ce n’est PAS fait** (filtre psychologique qui augmente la confiance).
3. **Bénéfices concrets étape par étape** (ce que la personne obtient).
4. **Preuve sociale** (captures, avis vérifiés, avant/après).
5. **Offre irrésistible + garantie** (ce qui est inclus, valeur perçue, sécurité).
6. **FAQ courte + bouton d’action unique répété aux endroits clés**.

---

## 4. Comment prompter l’IA (méthode et exemples prêts)

Une bonne instruction à l’IA suit toujours **5 blocs** :
**Rôle & Contexte → Structure des écrans → Direction artistique (style, couleurs, cadrage) → Contraintes techniques & SEO → Règles de finition (zéro lorem ipsum, responsive, sécurité)**.

### A. Prompt maître — Site vitrine ou SaaS complet

```text
Agis comme un architecte web senior et un directeur artistique spécialisé en conversion.

OBJECTIF DU PROJET :
Créer [type de site : ex. un portfolio d'agence / une application SaaS de gestion] pour [cible précise], afin d'obtenir [action principale : ex. demandes de devis / inscriptions].

DIRECTION ARTISTIQUE & CADRAGE :
- Thème clair (#f9f8f6) et mode sombre (#09090d), accent principal [#7c3aed] et accent secondaire [#f5b042] pour les résultats clés.
- Typographie : une police géométrique expressive pour les titres + une police lisible pour le corps + monospace à chiffres alignés pour les statistiques.
- Héro d'accueil : doit occuper proprement tout le premier écran (desktop et mobile) avec titre clair, 1 CTA principal, 1 CTA secondaire, 3 chiffres clés et un visuel détouré.
- Pages internes (Services, Offres, Réalisations, Blog) : l'en-tête occupe le premier écran jusqu'à une rangée unique de boutons de filtres alignés en bas de l'écran initial, et les cartes apparaissent au défilement.
- Zéro texte générique ou remplissage : des titres courts, concrets et orientés bénéfice client.

DONNÉES & FONCTIONNALITÉS :
- Base de données [Supabase] avec tables [services, projects, articles, offers, contact_messages].
- Espace Admin protégé par e-mail + mot de passe (inscriptions publiques désactivées), avec tableau de bord pré-rempli, édition complète et import direct de photos.

QUALITÉ TECHNIQUE OBLIGATOIRE :
- Images compressées (< 300 Ko), lazy loading sur les sections basses, priorité haute sur le visuel du héros.
- SEO complet : balises title/description par route, OpenGraph + Twitter Card avec image dédiée 1200x630, Schema.org JSON-LD, textes alt descriptifs, sitemap.xml et robots.txt.
- Responsive testé sur mobile (cibles tactiles >= 44px, aucun débordement horizontal).
```

### B. Prompt maître — Tunnel de vente haute conversion

```text
Agis comme un copywriter direct-response et un designer d'interfaces de conversion.

PRODUIT / OFFRE : [Décris l'offre, le prix et le délai]
CLIENT IDÉAL : [Qui achète et quel problème urgent il veut résoudre]
OBJECTION N°1 : [Ex. peur de perdre son argent / manque de temps]

STRUCTURE OBLIGATOIRE DE LA PAGE (SANS MENU DE NAVIGATION DISTRAYANT) :
1. Au-dessus de la ligne de flottaison : badge d'audience, promesse principale orientée transformation, sous-titre clair, bouton d'action très contrasté et élément de réassurance immédiat.
2. Section "À qui s'adresse ce programme" en 2 colonnes ("Fait pour vous si..." vs "Pas fait pour vous si...").
3. Programme en 3 ou 4 étapes concrètes (résultats tangibles, pas de blabla).
4. Section autorité / qui est derrière l'offre + preuves visuelles.
5. Bloc offre & garantie avec récapitulatif visuel de la valeur.
6. FAQ répondant aux 4 vraies objections + bouton d'action final.

RÈGLES VISUELLES & PERFORMANCE :
- Lisibilité irréprochable sur mobile (80 % du trafic vient des réseaux sociaux sur téléphone).
- Un seul bouton d'action principal répété de manière cohérente.
- Temps de chargement rapide : visuels compressés et aucun script lourd inutile.
```

### C. Prompt d’audit vitesse, mobile et SEO

```text
Fais un audit complet de mon projet sur 4 axes et applique les corrections :
1. SEO & Partage : vérifie sitemap.xml, robots.txt (bloquer /admin), balises meta title/description par page, OpenGraph + Twitter image 1200x630, JSON-LD et tous les attributs alt des images.
2. Performance & Mobile : repère toutes les images lourdes (> 400 Ko) et compresse-les sans perte visible ; ajoute loading="eager" + fetchPriority="high" uniquement au héros et loading="lazy" + decoding="async" ailleurs.
3. Ergonomie du premier écran : vérifie que le héros remplit bien l'écran d'accueil, et que sur les pages internes les boutons de filtres apparaissent dès le premier coup d'œil.
4. Vérifie la compilation et le typage TypeScript sans aucune erreur.
```

---

## 5. Les optimisations invisibles derrière le design

Ce sont ces détails « sous le capot » qui séparent un site amateur d’un vrai produit professionnel :

- **Poids des médias** : deux captures PNG non compressées peuvent peser **20 Mo** et faire fuir 60 % des visiteurs mobiles avant même l’affichage. Redimensionner à la taille utile (`1100–1280 px`) et compresser divise le poids par **15 à 25** sans perte visible.
- **Image de partage réseaux (`1200×630`)** : sans carte OpenGraph dédiée, WhatsApp, LinkedIn ou Facebook coupent mal votre photo ou n’affichent rien. Une image dédiée `og-preview.jpg` donne instantanément un rendu d’agence quand on partage le lien.
- **Routage SPA & fichiers statiques** : sur Vercel, sans `vercel.json` configuré, rafraîchir `/services` ou `/realisations` renvoie une erreur 404.
- **Sécurité base de données (RLS + `GRANT`)** : activer RLS sur Supabase ne suffit pas si les permissions PostgreSQL (`GRANT`) ne sont pas définies, ou si n’importe qui peut s’inscrire sur `/admin`. Il faut à la fois : permissions exactes, règles RLS lecture publique / écriture admin, et inscriptions publiques fermées.
- **Textes alternatifs (`alt`) et sémantique HTML** : les lecteurs d’écran et Google Images lisent vos balises `alt`, `<h1>`, `<nav>` et `<article>` pour comprendre votre expertise et mieux vous classer.

---

## 6. SEO : Site bien référencé vs Site sans référencement (et comment l’apprendre)

Beaucoup d’entrepreneurs pensent qu’il suffit de mettre un site en ligne pour recevoir des clients. En réalité, **un site sans SEO est comme une belle boutique cachée au fond d’une ruelle sans enseigne**.

### Comparatif concret : avec SEO vs sans SEO

| Critère | Site SANS référencement SEO | Site AVEC bon référencement SEO |
| :--- | :--- | :--- |
| **Visibilité Google** | Presque invisible, même parfois introuvable sur son propre nom au début | Indexé rapidement via `sitemap.xml`, apparaît sur le nom de marque + les services clés |
| **Source de clients** | 100 % dépendant de la publicité payante (Facebook/TikTok Ads) ou du bouche-à-oreille | Trafic régulier et gratuit 24h/24 grâce aux recherches Google ciblées |
| **Partage WhatsApp / LinkedIn** | Lien brut sans image ou vignette coupée peu engageante | Carte pro `1200×630` avec titre vendeur et résumé clair (taux de clic doublé) |
| **Vitesse mobile (3G/4G)** | Images lourdes de 3 à 10 Mo, visiteurs qui ferment l’onglet avant l’affichage | Images compressées (< 300 Ko), affichage fluide en moins de 2 secondes |
| **Crédibilité perçue** | Donne l’image d’un site amateur ou inachevé | Inspire confiance immédiate et justifie des tarifs plus élevés |
| **Rentabilité sur 6 à 12 mois** | Coût publicitaire continu pour maintenir les ventes | Effet boule de neige : chaque article et page continue d’attirer des prospects |

---

### Comment apprendre et pratiquer le SEO soi-même (plan simple en 5 étapes)

Tu n’as pas besoin d’outils payants à 100 $/mois pour maîtriser les bases qui produisent 80 % des résultats pour tes clients :

1. **Comprendre les 3 piliers du SEO** :
   - **Technique** : site rapide sur mobile, HTTPS, `sitemap.xml`, `robots.txt`, zéro lien cassé, balises propres.
   - **Contenu & Mots-clés** : répondre précisément aux questions que tes clients tapent dans Google.
   - **Autorité** : obtenir des liens depuis tes réseaux sociaux, fiches Google, annuaires locaux et partenaires.

2. **Trouver des mots-clés gratuitement en 10 minutes** :
   - Tape ton service dans Google (ex. *« développeur web Cotonou »* ou *« création tunnel de vente Afrique »*) et note toutes les suggestions automatiques + la section **« Autres questions posées »**.
   - Privilégie les expressions précises avec intention d’achat + lieu (ex. *« tarif site vitrine Bénin »*, *« maintenance informatique entreprise Cotonou »*).

3. **Appliquer la structure d’une page parfaite pour Google** :
   - **Balise `<title>` (< 60 caractères)** : mot-clé principal + bénéfice + marque.
   - **Balise `<meta description>` (130–160 caractères)** : donne envie de cliquer sans couper la phrase.
   - **Hiérarchie claire** : **1 seul `<h1>`** par page avec le sujet principal, puis des `<h2>` et `<h3>` logiques.
   - **Images optimisées** : nom de fichier clair, poids compressé (< 200 Ko) et texte alternatif (`alt`) descriptif sur chaque image.
   - **Maillage interne** : relier naturellement tes articles de blog vers tes pages Services, Réalisations et Contact.

4. **Utiliser les 4 outils gratuits essentiels** :
   - **Google Search Console** *(indispensable & gratuit)* : soumets ton `sitemap.xml`, demande l’indexation des nouvelles pages et regarde exactement sur quels mots Google affiche ton site.
   - **PageSpeed Insights** (`pagespeed.web.dev`) : mesure la vitesse mobile et repère instantanément les images ou scripts qui ralentissent la page.
   - **Google Business Profile** : fiche gratuite indispensable pour apparaître sur Google Maps à Cotonou et recueillir des avis clients 5 étoiles.
   - **SEO Meta in 1 Click** *(extension navigateur gratuite)* : vérifie en 1 clic les balises `Title`, `Description`, `H1–H3`, `alt` et `OpenGraph` de n’importe quel site client pour faire un mini-audit en 2 minutes !

5. **Ton meilleur exercice terrain dès cette semaine** :
   - Connecte ce portfolio à **Google Search Console** et soumets `https://carloskouye.vercel.app/sitemap.xml`.
   - Rédige 1 article par mois dans ton Admin sur une vraie question de tes clients (ex. *« Combien coûte un site web au Bénin ? »*, *« Pourquoi votre site n’apparaît pas sur Google ? »*).
   - Utilise ton propre portfolio comme **étude de cas SEO** pour vendre des audits et optimisations SEO à tes futurs clients !

---

## 7. Checklist complète avant publication

- [ ] **Promesse claire en 3 secondes** sur le premier écran.
- [ ] **Un seul CTA principal** dominant par vue (pas 4 boutons concurrents).
- [ ] **Toutes les images compressées** (< 400 Ko pour les visuels, < 100 Ko pour les miniatures/cartes).
- [ ] **Favicon multi-tailles + logo adapté** au mode clair et au mode sombre.
- [ ] **`og-preview.jpg` (1200×630)** testé et configuré dans `index.html`.
- [ ] **`robots.txt` + `sitemap.xml`** en place et soumis dans **Google Search Console** après déploiement.
- [ ] **Attributs `alt` descriptifs** sur toutes les photos de projets, articles et portraits.
- [ ] **Zéro débordement horizontal** sur mobile (360 px / 390 px de large) et navigation fluide.
- [ ] **Page `/admin` bloquée aux moteurs (`noindex` + `Disallow: /admin`)** et protégée côté base de données.
- [ ] **`npm run lint` et `npm run build`** sans aucune erreur.

---

## 8. Idées d’articles & posts LinkedIn prêts à publier

Tu peux transformer ce guide directement en contenus à forte autorité pour ton blog ou LinkedIn :

1. **« Un beau site ne suffit pas : les 5 optimisations invisibles qui font vraiment vendre »**
   - *Angle* : montrer pourquoi le design n’est que 30 % du travail (poids des images divisé par 20 sur mobile, aperçu WhatsApp/LinkedIn 1200×630, SEO technique, tunnel de clarté, sécurité admin).
2. **« Site avec SEO vs site sans SEO : pourquoi votre beau site ne vous rapporte aucun client »**
   - *Angle* : expliquer simplement pourquoi Google ignore les sites non structurés, et partager 3 actions rapides (Google Search Console, vitesse mobile, balises claires).
3. **« Pourquoi demander à l’IA "fais-moi un site" donne un mauvais résultat (et comment lui parler comme un pro) »**
   - *Angle* : partager ta méthode en 4 blocs (cible + direction artistique + cadrage des écrans + contraintes techniques) et expliquer la différence entre un simple prompt et un vrai cahier des charges.
4. **« Comment j’ai divisé le poids de mon portfolio par 20 pour qu’il charge instantanément sur mobile »**
   - *Angle* : retour d’expérience concret (captures de 10 Mo → < 400 Ko, chargement prioritaire du héros, mise en cache et aperçu instantané).
