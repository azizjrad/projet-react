import { useState, useEffect } from "react";
import RecipeCard from "./recipeCard";
import recipesData from "../data/recipes.json";

function RecipeList() {
  const [recipes, setRecipes] = useState([]);

  // Load recipes when component mounts
  useEffect(() => {
    setRecipes(recipesData);
  }, []);

  return (
    <div className="recipe-list-page">
      <h2>Toutes les Recettes</h2>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default RecipeList;
