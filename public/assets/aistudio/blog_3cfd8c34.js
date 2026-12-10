/* ============================================================
   CARLOS KOUYE — PORTFOLIO
   blog.js : filtres catégories + newsletter
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ========== FILTRES BLOG ========== */
    const filtresBtns = document.querySelectorAll('.filtre-blog');
    const articlesCartes = document.querySelectorAll('.article-carte');
    const aucunArticle = document.getElementById('aucunArticle');

    const filtrerArticles = (cat) => {
        let visibles = 0;

        articlesCartes.forEach((carte, index) => {
            const categorie = carte.getAttribute('data-cat');
            const correspondance = cat === 'tous' || categorie === cat;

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

        if (aucunArticle) {
            visibles === 0
                ? aucunArticle.classList.remove('cache')
                : aucunArticle.classList.add('cache');
        }
    };

    filtresBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filtresBtns.forEach(b => b.classList.remove('actif'));
            btn.classList.add('actif');
            filtrerArticles(btn.getAttribute('data-cat'));
        });
    });

    filtrerArticles('tous');

    /* ========== NEWSLETTER ========== */
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = newsletterForm.querySelector('input[type="email"]');
            const btn = newsletterForm.querySelector('button');

            if (!input.value.trim()) return;

            // Simuler envoi
            btn.textContent = '✅ Inscrit !';
            btn.style.background = '#22c55e';
            input.value = '';

            setTimeout(() => {
                btn.innerHTML = 'S\'abonner <i class="fas fa-paper-plane"></i>';
                btn.style.background = '#a07cff';
            }, 3000);
        });
    }

    console.log('✅ blog.js chargé');
});