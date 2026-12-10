/* realisations.js : filtres catégories projets */

document.addEventListener('DOMContentLoaded', () => {

    const filtresBtns = document.querySelectorAll('.filtre-btn');
    const projetsCartes = document.querySelectorAll('.projet-carte');
    const aucunResultat = document.getElementById('aucunResultat');

    const filtrer = (filtre) => {
        let visibles = 0;

        projetsCartes.forEach((carte, index) => {
            const categorie = carte.getAttribute('data-categorie');
            const correspondance = filtre === 'tous' || categorie === filtre;

            if (correspondance) {
                carte.classList.remove('masque');
                carte.classList.add('visible');
                carte.style.animationDelay = `${index * 0.08}s`;
                visibles++;
            } else {
                carte.classList.add('masque');
                carte.classList.remove('visible');
            }
        });

        // Afficher message si aucun résultat
        if (aucunResultat) {
            if (visibles === 0) {
                aucunResultat.classList.remove('cache');
            } else {
                aucunResultat.classList.add('cache');
            }
        }
    };

    filtresBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Retirer actif sur tous
            filtresBtns.forEach(b => b.classList.remove('actif'));
            // Activer le bouton cliqué
            btn.classList.add('actif');
            // Filtrer
            const filtre = btn.getAttribute('data-filtre');
            filtrer(filtre);
        });
    });

    // Afficher tous au démarrage
    filtrer('tous');

    console.log('✅ realisations.js chargé');
});