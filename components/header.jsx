import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">Explorateur de Recettes</h1>
        <nav>
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          <Link to="/recipes" className="nav-link">
            Recettes
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
