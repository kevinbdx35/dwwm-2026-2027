// L'affichage : déjà écrit, vous n'y touchez pas.
const day = document.querySelector('#jour');
const button = document.querySelector('#reserver');
const message = document.querySelector('#message');

// Au clic : le jour choisi, ou un rappel si le champ est vide
button.addEventListener('click', () => {
  const chosen = day.value.trim();
  if (chosen === '') {
    message.textContent = 'Veuillez écrire un jour : samedi ou dimanche.';
    return;
  }
  message.textContent = `Visite notée pour ${chosen}, à 15 h.`;
});
