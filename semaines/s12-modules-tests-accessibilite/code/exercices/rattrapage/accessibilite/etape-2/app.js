// L'affichage : déjà écrit. Un clic sur le bouton ajoute le musée aux favoris.
const favorite = document.querySelector('#favori');
const message = document.querySelector('#message');

// Au clic : le message change, et le bouton aussi
favorite.addEventListener('click', () => {
  message.textContent = 'Le musée de Dinan est dans vos favoris.';
  favorite.textContent = 'Dans vos favoris';
});
