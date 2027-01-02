// La carte d'un article : un composant qui reçoit une prop
export function ProductCard({ product }) {
  // Le rendu : un article, comme une carte
  return (
    // La carte : un article
    <article className="carte">
      {/* La photo, à gauche sur un grand écran */}
      <img className="carte-photo" src={product.image} alt={product.alt} width="960" height="640" />
      {/* Le texte de la carte, au milieu */}
      <div className="carte-texte">
        {/* Le rayon, dans une étiquette noire */}
        <p className="carte-rayon">{product.category}</p>
        {/* Le nom de l'article */}
        <h2 className="carte-titre">{product.name}</h2>
        {/* Une phrase pour donner envie */}
        <p>{product.summary}</p>
      </div>
      {/* Le prix, sur le fond jaune fluo, à droite */}
      <div className="carte-prix">
        {/* Le prix en euros */}
        <p className="carte-montant">{product.price} €</p>
        {/* Le lien vers la page de l'article (palier 2) */}
        <a className="carte-lien" href={`/produits/${product.id}`}>
          {/* Le texte du lien */}
          Voir l'article
        </a>
      </div>
    </article>
  );
}
