// Consolidation — Un test par cas : la page, déjà écrite.
import { departmentName } from './logic.js';

const message = document.querySelector('#message');
const list = document.querySelector('#liste');
for (const code of ['22', '29', '35', '56', '75']) {
  const item = document.createElement('li');
  item.textContent = `${code} : ${departmentName(code)}`;
  list.append(item);
}
message.textContent = 'Cinq codes, cinq réponses';
