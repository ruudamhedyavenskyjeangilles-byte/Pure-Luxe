// Bouton « Retour en haut » : visible seulement après un défilement
const btnHaut = document.getElementById('btnHaut');

window.addEventListener('scroll', function () {
  if (window.scrollY > 300) {
    btnHaut.classList.add('visible');
  } else {
    btnHaut.classList.remove('visible');
  }
});

btnHaut.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});