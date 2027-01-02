// Le composant principal de la boutique.
// Palier 1 : il affiche la carte du premier article.
// Palier 2 : il affichera l'en-tête, la boutique et le pied de page ; palier 3 : les routes.
import { PRODUCTS } from './data.js';
// La carte, écrite dans ProductCard.jsx
import { ProductCard } from './ProductCard.jsx';

export default function App() {
  return (
    <main className="page">
      <h1 className="page-titre">Grève et Bitume</h1>
      {/* Palier 1, étape 1 : la carte de PRODUCTS[0], sous ce commentaire. */}
      {/* La carte du premier article : la prop product */}
      <ProductCard product={PRODUCTS[0]} />
    </main>
  );
}
