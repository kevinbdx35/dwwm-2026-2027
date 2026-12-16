// Le menu : il marche à la souris seulement. Voir la consigne.
const opener = document.querySelector('#ouvrir');
const menu = document.querySelector('#menu');

// Au clic : le menu s'ouvre, ou se ferme
opener.addEventListener('click', () => {
  menu.hidden = !menu.hidden;
});
