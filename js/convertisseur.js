// Convertisseur de prix USD <-> HTG
// Taux indicatif : à mettre à jour par la boutique
const TAUX_USD_HTG = 135;

const formulaire = document.getElementById('formConvertisseur');
const champMontant = document.getElementById('montant');
const choixSens = document.getElementById('sens');
const resultat = document.getElementById('resultatConversion');

// Affiche le taux utilisé sous le convertisseur
document.getElementById('tauxAffiche').textContent = TAUX_USD_HTG;

// Met un nombre en forme : 2 décimales maximum, séparateurs français
function formater(nombre) {
  return nombre.toLocaleString('fr-FR', { maximumFractionDigits: 2 });
}

formulaire.addEventListener('submit', function (event) {
  event.preventDefault(); // évite le rechargement de la page

  // Un champ de saisie renvoie du texte : Number() le transforme en nombre
  const montant = Number(champMontant.value);

  // Vérification : il faut un nombre positif
  if (champMontant.value === '' || montant < 0) {
    resultat.textContent = 'Veuillez entrer un montant valide.';
    return;
  }

  if (choixSens.value === 'usd-htg') {
    const enGourdes = montant * TAUX_USD_HTG;
    resultat.textContent = formater(montant) + ' USD = ' + formater(enGourdes) + ' HTG';
  } else {
    const enDollars = montant / TAUX_USD_HTG;
    resultat.textContent = formater(montant) + ' HTG = ' + formater(enDollars) + ' USD';
  }
});