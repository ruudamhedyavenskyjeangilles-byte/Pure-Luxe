// Filtre du Lookbook : affiche seulement les looks de la catégorie choisie
const boutons = document.querySelectorAll('.filter-btn');
const looks = document.querySelectorAll('#galerie > [data-categorie]');

boutons.forEach(function (bouton) {
  bouton.addEventListener('click', function () {
    const choix = bouton.dataset.filtre; // "tous", "femme", "homme"...

    // 1. Mettre à jour l'aspect des boutons
    boutons.forEach(function (b) {
      const actif = (b === bouton);
      b.classList.toggle('active', actif);
      b.setAttribute('aria-pressed', actif);
    });

    // 2. Afficher ou cacher chaque look
    looks.forEach(function (look) {
      const categories = look.dataset.categorie.split(' ');
      if (choix === 'tous' || categories.includes(choix)) {
        look.classList.remove('d-none');
      } else {
        look.classList.add('d-none');
      }
    });
  });
});