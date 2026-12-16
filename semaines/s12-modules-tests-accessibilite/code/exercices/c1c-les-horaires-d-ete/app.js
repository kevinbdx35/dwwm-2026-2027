// L'affichage : déjà écrit, vous n'y touchez pas.
const city = document.querySelector('#ville');
const button = document.querySelector('#envoyer');
const message = document.querySelector('#message');

// Au clic : un message avec la ville tapée
button.addEventListener('click', () => {
  const chosen = city.value.trim();
  message.textContent = chosen === '' ? 'Veuillez écrire une ville.' : `Trajet depuis ${chosen} : voir le plan d'accès.`;
});
