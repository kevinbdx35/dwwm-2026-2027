// L'affichage : déjà écrit, vous n'y touchez pas.
const day = document.querySelector('#jour');
const button = document.querySelector('#voir');
const hours = document.querySelector('#horaires');

// Au clic : les horaires du jour écrit dans le champ
button.addEventListener('click', () => {
  const wanted = day.value.trim().toLowerCase();
  hours.textContent = wanted === 'lundi' ? 'Fermé le lundi.' : 'Ouvert de 10 h à 18 h.';
});
