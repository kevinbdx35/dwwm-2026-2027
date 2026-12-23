// La carte du palier 1 : on importe le composant
import { RecipeCard } from './RecipeCard.jsx';

// The page of the challenge. Palier 1: show one RecipeCard here.
export function App() {
  return (
    <main>
      <h1>La carte de saison</h1>
      <h2>Une recette</h2>
      <div className="apercu">
        {/* Une carte : chaque donnée est une prop */}
        <RecipeCard
          // La photo, dans public/images
          image="images/veloute.webp"
          // Son texte alternatif, pour les lecteurs d'écran
          alt="Un velouté orange dans un bol de terre cuite, avec des graines de courge et un trait de crème, entouré de petites courges et de feuilles mortes"
          // La saison, en texte
          seasonLabel="automne"
          // Le temps en minutes : un nombre, entre accolades
          minutes={50}
          // Le nom de la recette
          name="Velouté de potiron rôti"
          // Le type de plat
          course="Entrée"
          // La phrase qui la décrit
          text="Le potiron rôti avant d'être mixé dans un bouillon de volaille, avec des graines grillées."
          // La balise se ferme seule : pas d'enfant
        />
      </div>
    </main>
  );
}
