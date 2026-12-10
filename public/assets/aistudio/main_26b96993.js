/* CARLOS KOUYE  PORTFOLIO
   main.js : fonctionnalités communes à toutes les pages
   - Loader de page
   - Thème clair/sombre
   - Navbar (scroll + burger)
   - Bouton retour en haut
   - Animations au scroll (IntersectionObserver)
   - Bande tech défilante (duplication)
   - WhatsApp flottant */

document.addEventListener('DOMContentLoaded', () => {

    /* LOADER PAGE */
    const loader = document.querySelector('.loader-page');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('cache');
            }, 400);
        });
    }

    /* THÈME CLAIR / SOMBRE */
    const html = document.documentElement;
    const btnTheme = document.getElementById('btnTheme');

    // Charger le thème sauvegardé ou détecter la préférence système
    const themeSauvegarde = localStorage.getItem('theme-carlos');
    const prefereSombre = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const themeInitial = themeSauvegarde || (prefereSombre ? 'dark' : 'light');
    html.setAttribute('data-theme', themeInitial);

    const mettreAJourIconeTheme = () => {
        if (!btnTheme) return;
        const theme = html.getAttribute('data-theme');
        const icone = btnTheme.querySelector('i');
        if (!icone) return;
        if (theme === 'dark') {
            icone.classList.replace('fa-moon', 'fa-sun');
        } else {
            icone.classList.replace('fa-sun', 'fa-moon');
        }
    };

    mettreAJourIconeTheme();

    if (btnTheme) {
        btnTheme.addEventListener('click', () => {
            const actuel = html.getAttribute('data-theme');
            const nouveau = actuel === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-theme', nouveau);
            localStorage.setItem('theme-carlos', nouveau);
            mettreAJourIconeTheme();
        });
    }

    /* NAVBAR AU SCROLL */
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('defilement');
            } else {
                navbar.classList.remove('defilement');
            }
        }, { passive: true });
    }

    /* MENU BURGER */
    const burger = document.querySelector('.burger');
    const liensNav = document.querySelector('.liens-nav');

    if (burger && liensNav) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('actif');
            liensNav.classList.toggle('actif');
            // Bloquer le scroll quand le menu est ouvert
            document.body.style.overflow = liensNav.classList.contains('actif') ? 'hidden' : '';
        });

        // Fermer le menu en cliquant sur un lien
        liensNav.querySelectorAll('a').forEach(lien => {
            lien.addEventListener('click', () => {
                burger.classList.remove('actif');
                liensNav.classList.remove('actif');
                document.body.style.overflow = '';
            });
        });

        // Fermer en cliquant en dehors
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && liensNav.classList.contains('actif')) {
                burger.classList.remove('actif');
                liensNav.classList.remove('actif');
                document.body.style.overflow = '';
            }
        });
    }

    /* LIEN ACTIF DANS LA NAVBAR */
    const pageCourante = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.liens-nav a').forEach(lien => {
        const href = lien.getAttribute('href');
        if (href === pageCourante || (pageCourante === '' && href === 'index.html')) {
            lien.classList.add('actif');
        }
    });

    /* SMOOTH SCROLL */
    document.querySelectorAll('a[href^="#"]').forEach(ancre => {
        ancre.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const cible = document.querySelector(href);
            if (cible) {
                e.preventDefault();
                cible.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* BOUTON RETOUR EN HAUT */
    const retourHaut = document.querySelector('.retour-haut');
    if (retourHaut) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 400) {
                retourHaut.classList.add('visible');
            } else {
                retourHaut.classList.remove('visible');
            }
        }, { passive: true });

        retourHaut.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* ANIMATIONS AU SCROLL (IntersectionObserver) */
    const elementsAAnimer = document.querySelectorAll(
        '.apparition, .apparition-gauche, .apparition-droite'
    );

    if (elementsAAnimer.length > 0) {
        const observateur = new IntersectionObserver((entrees) => {
            entrees.forEach(entree => {
                if (entree.isIntersecting) {
                    entree.target.classList.add('visible');
                    observateur.unobserve(entree.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        elementsAAnimer.forEach(el => observateur.observe(el));
    }

    /* BANDE TECH DÉFILANTE (duplication pour boucle) */
    const bandeDefilement = document.querySelector('.bande-defilement');
    if (bandeDefilement) {
        // Dupliquer le contenu pour un défilement infini
        const contenuOriginal = bandeDefilement.innerHTML;
        bandeDefilement.innerHTML = contenuOriginal + contenuOriginal;
    }

    /* FAQ ACCORDÉON */
    document.querySelectorAll('.faq-question').forEach(question => {
        question.addEventListener('click', () => {
            const item = question.closest('.faq-element');
            const estActif = item.classList.contains('actif');

            // Fermer tous les éléments ouverts
            document.querySelectorAll('.faq-element.actif').forEach(el => {
                el.classList.remove('actif');
            });

            // Ouvrir seulement si ce n'était pas déjà ouvert
            if (!estActif) {
                item.classList.add('actif');
            }
        });
    });

    /* COMPTEUR ANIMÉ (stats) */
    const compteurs = document.querySelectorAll('.compteur');
    if (compteurs.length > 0) {
        const observateurCompteur = new IntersectionObserver((entrees) => {
            entrees.forEach(entree => {
                if (entree.isIntersecting) {
                    const el = entree.target;
                    const cible = parseInt(el.getAttribute('data-cible'));
                    const suffixe = el.getAttribute('data-suffixe') || '';
                    const duree = 1800;
                    const debut = performance.now();

                    const animer = (maintenant) => {
                        const progres = Math.min((maintenant - debut) / duree, 1);
                        const easeOut = 1 - Math.pow(1 - progres, 3);
                        el.textContent = Math.round(easeOut * cible) + suffixe;
                        if (progres < 1) requestAnimationFrame(animer);
                    };

                    requestAnimationFrame(animer);
                    observateurCompteur.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        compteurs.forEach(el => observateurCompteur.observe(el));
    }

    console.log('✅ Carlos Kouye Portfolio — main.js chargé');
});