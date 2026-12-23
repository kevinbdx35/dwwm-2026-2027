# Grille de critique du code généré

Pour chaque fichier, répondez par **oui**, **non** ou **je ne sais pas**, et notez la ligne concernée.
Un « je ne sais pas » est une bonne réponse : c'est une question à poser (au formateur, à la documentation).

| # | Question | escape-html.js |
|---|---|---|
| 1 | Le code fait-il **tout** ce que dit la spécification, et seulement cela ? | non : les guillemets manquent, et `&` est remplacé en dernier (ligne 14) |
| 2 | Les **cas limites** sont-ils traités (liste vide, zéro, négatif, dernier élément) ? | je ne sais pas |
| 3 | Les **mauvaises entrées** lèvent-elles l'erreur prévue (`TypeError`, `RangeError`) ? | non : rien ne vérifie `text` |
| 4 | **Sécurité** : une donnée venue de l'utilisateur peut-elle casser la page ou l'application ? | oui : `"` non échappé casse un attribut (XSS) |
| 5 | Le code utilise-t-il des fonctions, options ou paquets qui **existent vraiment** (vérifié sur MDN) ? | oui : `replace` existe (MDN) |
| 6 | Le style est-il celui de la formation (`const`, `===`, fonctions courtes, noms clairs) ? | oui |
| 7 | Pouvez-vous **expliquer chaque ligne** sans aide ? | oui |
| 8 | Des **tests** prouvent-ils que le code marche ? | non : aucun test |

**Verdict** : je corrige.

Règle du palier 2a : un code que vous ne pouvez pas expliquer ligne par ligne ne se garde pas.
