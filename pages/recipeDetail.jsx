import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { supabase } from "../services/supabase";
import recipes from "../data/recipes.json";

function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(id));

  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Handle case where recipe is not found
  if (!recipe) {
    return (
      <div className="recipe-detail-page">
        <h2>Recette introuvable 😕</h2>
        <Link to="/recipes" className="btn">
          Retour aux Recettes
        </Link>
      </div>
    );
  }

  // Add recipe to Supabase favorites table
  const addFavorite = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.from("favorites").insert([
        {
          user_id: "demo_user",
          recipe_id: recipe.id,
          recipe_name: recipe.name,
        },
      ]);

      if (error) throw error;

      setIsSaved(true);
      alert("Ajouté aux favoris! ⭐");
    } catch (error) {
      console.error("Erreur lors de l'ajout aux favoris:", error);
      alert(
        "Erreur lors de l'ajout aux favoris. Consultez la console pour plus de détails."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="recipe-detail-page">
      <Link to="/recipes" className="back-link">
        ← Retour aux Recettes
      </Link>

      <div className="recipe-detail">
        <img src={recipe.image} alt={recipe.name} className="detail-image" />

        <div className="detail-content">
          <h1>{recipe.name}</h1>
          <p className="recipe-time">⏱️ Temps de cuisson: {recipe.time}</p>

          <h3>Ingrédients:</h3>
          <ul className="ingredients-list">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

          <h3>Instructions:</h3>
          <p className="instructions">{recipe.steps}</p>

          <button
            onClick={addFavorite}
            className="btn btn-favorite"
            disabled={isSaved || isLoading}
          >
            {isLoading
              ? "Enregistrement..."
              : isSaved
              ? "Déjà dans les favoris ⭐"
              : "Ajouter aux favoris ⭐"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetail;
