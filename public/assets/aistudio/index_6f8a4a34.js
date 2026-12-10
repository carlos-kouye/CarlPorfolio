/* ============================================================
   CARLOS KOUYE — PORTFOLIO
   index.js : spécifique à la page d'accueil
   - Machine à écrire (desktop uniquement)
   - Données projets + blog
   - Carrousels projets et blog
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ========== MACHINE À ÉCRIRE (desktop uniquement) ========== */
    const nomAnime = document.getElementById('nomAnime');
    const estDesktop = () => window.innerWidth > 768;

    if (nomAnime && estDesktop()) {
        const textes = ['Carlos Kouye.', 'Développeur web.', 'Funnel Builder.', 'Designer IA.'];
        let indexTexte = 0;
        let indexChar = 0;
        let suppression = false;
        let pauseActive = false;

        const ecrire = () => {
            if (pauseActive) return;

            const texteCourant = textes[indexTexte];

            if (!suppression) {
                nomAnime.textContent = texteCourant.substring(0, indexChar + 1);
                indexChar++;

                if (indexChar === texteCourant.length) {
                    pauseActive = true;
                    setTimeout(() => {
                        pauseActive = false;
                        suppression = true;
                    }, 2000);
                }
            } else {
                nomAnime.textContent = texteCourant.substring(0, indexChar - 1);
                indexChar--;

                if (indexChar === 0) {
                    suppression = false;
                    indexTexte = (indexTexte + 1) % textes.length;
                }
            }

            const delai = suppression ? 60 : 100;
            setTimeout(ecrire, delai);
        };

        // Démarrer avec un délai
        setTimeout(ecrire, 600);
    }


    /* ========== ANIMATION HERO MOBILE ========== */
    const estMobile = () => window.innerWidth <= 768;

    if (estMobile()) {
        const hero = document.querySelector('.hero');
        if (hero) {
            // Injecter la div photo animée
            const photoDiv = document.createElement('div');
            photoDiv.classList.add('hero-photo-mobile');
            hero.insertBefore(photoDiv, hero.firstChild);
        }
    }

    /* ========== DONNÉES PROJETS (accueil) ==========
   tag = un des 4 services : Développement web / Funnel Building / Design & IA / Maintenance
   Les images placehold.co sont des PLACEHOLDERS : remplace-les par tes vraies captures */
    const projets = [
        {
            titre: 'Tunnel webinaire — Coach sportif',
            description: 'Page d\'inscription optimisée avec copywriting vendeur pour maximiser les inscriptions.',
            image: 'img/ma premiere création de tunnel de vente.png',
            tag: 'Funnel Building',
            lien: 'projet.html'
        },
        {
            titre: 'Tunnel Saint-Valentin',
            description: 'Tunnel événementiel avec offre limitée dans le temps, fort taux de conversion.',
            image: 'img/M003T1402 C Long Scroll Extended MacBook Screen Mockup 15Mar25.png',
            tag: 'Funnel Building',
            lien: 'projet.html'
        },
        {
            titre: 'Site web universitaire',
            description: 'Architecture claire, navigation intuitive et design moderne adapté à l\'institution.',
            image: 'https://placehold.co/600x400/2f6fe8/ffffff?text=Site+Universitaire',
            tag: 'Développement web',
            lien: 'projet.html'
        },
        {
            titre: 'Site e-commerce produits',
            description: 'Pages produits optimisées, parcours d\'achat fluide et design qui inspire confiance.',
            image: 'https://placehold.co/600x400/6d4aff/ffffff?text=E-commerce',
            tag: 'Développement web',
            lien: 'projet.html'
        },
        {
            titre: 'Affiches & bannières réseaux',
            description: 'Visuels publicitaires impactants pour booster la visibilité en ligne.',
            image: 'https://placehold.co/600x400/f5b042/141a26?text=Design+%26+IA',
            tag: 'Design & IA',
            lien: 'projet.html'
        },
        {
            titre: 'Dépannage et remise en état de PC',
            description: 'Diagnostic, nettoyage, réinstallation du système et récupération des données.',
            image: 'https://placehold.co/600x400/22c55e/ffffff?text=Maintenance',
            tag: 'Maintenance',
            lien: 'projet.html'
        },
    ];

    /* ========== DONNÉES BLOG ========== */
    const articles = [
        {
            titre: 'Comment créer une page de vente qui convertit',
            description: 'Découvrez les éléments essentiels d\'un tunnel de vente performant adapté au marché africain.',
            image: 'https://placehold.co/600x360/5a9eff/ffffff?text=Tunnel+de+vente',
            categorie: 'Marketing',
            date: '15 Jan 2025',
            lien: 'article.html'
        },
        {
            titre: '5 erreurs à éviter lors de la création de votre site web',
            description: 'Les erreurs les plus fréquentes des débutants et comment les éviter pour un site professionnel.',
            image: 'https://placehold.co/600x360/a07cff/ffffff?text=Développement+web',
            categorie: 'Dev web',
            date: '22 Jan 2025',
            lien: 'article.html'
        },
        {
            titre: 'Ordinateur lent ? Les vérifications à faire avant d\'appeler un technicien',
            description: 'Les réflexes simples pour diagnostiquer une lenteur et savoir quand faire appel à un professionnel.',
            image: 'https://placehold.co/600x360/22c55e/ffffff?text=Maintenance',
            categorie: 'Maintenance',
            date: '5 Fév 2025',
            lien: 'article.html'
        },
    ];

    /* ========== GÉNÉRATEUR DE CARROUSEL ========== */
    const creerCarrousel = (config) => {
        const { pisteId, precedentId, suivantId, compteurId, donnees, rendreCarte, parPage } = config;

        const piste = document.getElementById(pisteId);
        const btnPrecedent = document.getElementById(precedentId);
        const btnSuivant = document.getElementById(suivantId);
        const compteur = document.getElementById(compteurId);

        if (!piste || !donnees.length) return;

        let indexActuel = 0;
        const total = donnees.length;

        // Générer les cartes
        donnees.forEach(item => {
            const carte = document.createElement('div');
            carte.innerHTML = rendreCarte(item);
            piste.appendChild(carte.firstElementChild);
        });

        const nbParPage = () => window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : parPage;

        const mettreAJour = () => {
            const nb = nbParPage();
            const premiere = piste.firstElementChild;
            const ecart = parseFloat(getComputedStyle(piste).columnGap) || 0;
            const decalage = indexActuel * (premiere.offsetWidth + ecart);
            piste.style.transform = `translateX(-${decalage}px)`;

            if (compteur) {
                const pageActuelle = indexActuel + 1;
                const pagesTotal = Math.max(1, total - nb + 1);
                compteur.textContent = `${pageActuelle} / ${pagesTotal}`;
            }

            if (btnPrecedent) btnPrecedent.disabled = indexActuel === 0;
            if (btnSuivant) btnSuivant.disabled = indexActuel >= total - nb;
        };

        if (btnPrecedent) {
            btnPrecedent.addEventListener('click', () => {
                if (indexActuel > 0) {
                    indexActuel--;
                    mettreAJour();
                }
            });
        }

        if (btnSuivant) {
            btnSuivant.addEventListener('click', () => {
                if (indexActuel < total - nbParPage()) {
                    indexActuel++;
                    mettreAJour();
                }
            });
        }

        window.addEventListener('resize', () => {
            indexActuel = 0;
            mettreAJour();
        }, { passive: true });

        mettreAJour();
    };

    /* ========== CARROUSEL PROJETS ========== */
    creerCarrousel({
        pisteId: 'carrouselProjets',
        precedentId: 'projetsPrecedent',
        suivantId: 'projetsSuivant',
        compteurId: 'projetsCompteur',
        donnees: projets,
        parPage: 3,
        rendreCarte: (projet) => `
            <div class="carte-projet">
                <div class="carte-projet-image">
                    <img src="${projet.image}" alt="${projet.titre}" loading="lazy">
                    <span class="carte-projet-tag">${projet.tag}</span>
                </div>
                <div class="carte-projet-contenu">
                    <h3>${projet.titre}</h3>
                    <p>${projet.description}</p>
                    <a href="${projet.lien}" class="carte-projet-lien">
                        Voir le projet <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `
    });

    /* ========== CARROUSEL BLOG ========== */
    creerCarrousel({
        pisteId: 'carrouselBlog',
        precedentId: 'blogPrecedent',
        suivantId: 'blogSuivant',
        compteurId: 'blogCompteur',
        donnees: articles,
        parPage: 3,
        rendreCarte: (article) => `
            <div class="carte-blog">
                <div class="carte-blog-image">
                    <img src="${article.image}" alt="${article.titre}" loading="lazy">
                </div>
                <div class="carte-blog-contenu">
                    <div class="carte-blog-meta">
                        <span>${article.categorie}</span>
                        <span>${article.date}</span>
                    </div>
                    <h3>${article.titre}</h3>
                    <p>${article.description}</p>
                    <a href="${article.lien}" class="carte-blog-lien">
                        Lire l'article <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `
    });


    console.log('✅ index.js chargé');
});