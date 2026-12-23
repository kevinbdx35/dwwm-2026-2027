// RecipeCard : la carte d'une recette, ses données en props
export function RecipeCard({ image, alt, seasonLabel, minutes, name, course, text }) {
  // Ce que le composant affiche
  return (
    // La carte : un article
    <article className="recette-carte">
      {/* Le cadre de la photo, qui porte la légende */}
      <div className="recette-photo">
        {/* La photo, avec son texte alternatif */}
        <img className="recette-image" src={image} alt={alt} />
        {/* La légende : la saison et le temps */}
        <p className="recette-saison">{seasonLabel} - {minutes} min</p>
      </div>
      {/* Le texte de la carte */}
      <div className="recette-texte">
        {/* Le nom de la recette */}
        <h3 className="recette-nom">{name}</h3>
        {/* Le type de plat */}
        <p className="recette-plat">{course}</p>
        {/* Une phrase pour la décrire */}
        <p className="recette-description">{text}</p>
        {/* Le lien vers toutes les recettes (palier 2) */}
        <a className="recette-lien" href="#recettes">Voir la recette</a>
      </div>
    </article>
  );
}
