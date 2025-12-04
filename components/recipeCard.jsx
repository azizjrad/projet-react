import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} className="recipe-image" />
      <div className="recipe-info">
        <h3>{recipe.name}</h3>
        <p className="recipe-time">⏱️ {recipe.time}</p>
        <Link to={`/recipe/${recipe.id}`} className="btn">
          Voir la Recette
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
