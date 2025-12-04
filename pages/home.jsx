import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <div className="hero">
        <h1>Bienvenue sur l'Explorateur de Recettes! </h1>
        <Link to="/recipes" className="btn btn-large">
          Explorer les Recettes
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>Recettes Simples</h3>
          <p>Des recettes faciles à suivre pour les débutants</p>
        </div>
        <div className="feature-card">
          <h3>⭐ Sauvegarder les Favoris</h3>
          <p>Marquez les recettes que vous aimez en un clic</p>
        </div>
        <div className="feature-card">
          <h3>Cuisine Rapide</h3>
          <p>Trouvez des recettes par temps de cuisson</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
