// Consolidation — Corriger un fichier de tests : la page, déjà écrite.
import { hasPhone } from './logic.js';

const MUSEUMS = [
  { name: 'musée de Dinan', Telephone: '02 96 39 45 20' },
  { name: 'musée sans numéro', Telephone: null },
];

for (const museum of MUSEUMS) {
  const item = document.createElement('li');
  item.textContent = `${museum.name} : ${hasPhone(museum) ? 'on peut appeler' : 'pas de téléphone'}`;
  document.querySelector('#liste').append(item);
}
document.querySelector('#message').textContent = `${MUSEUMS.length} musées`;
