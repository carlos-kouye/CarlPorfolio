/* offres.js : gestion du toggle catégories offres */

document.addEventListener('DOMContentLoaded', () => {

    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const offresGrilles = {
        web: document.getElementById('offres-web'),
        tunnel: document.getElementById('offres-tunnel'),
        design: document.getElementById('offres-design'),
        formations: document.getElementById('offres-formations'),
    };

    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {

            // Retirer actif sur tous les boutons
            toggleBtns.forEach(b => b.classList.remove('actif'));

            // Cacher toutes les grilles
            Object.values(offresGrilles).forEach(grille => {
                if (grille) grille.classList.add('cache');
            });

            // Activer le bouton cliqué
            btn.classList.add('actif');

            // Afficher la grille correspondante
            const categorie = btn.getAttribute('data-categorie');
            if (offresGrilles[categorie]) {
                offresGrilles[categorie].classList.remove('cache');
            }
        });
    });

    console.log('✅ offres.js chargé');
});