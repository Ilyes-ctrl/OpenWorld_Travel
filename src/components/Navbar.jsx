import { Link } from "react-router-dom";
import '../App.css';

export default function NavBar() {
  return (
    <header className="navbar">
      <h1 className="navbar-logo">
        <Link to="/">OpenWorld Travel</Link>
      </h1>

      <nav className="navbar-links">
        <Link to="/" className="nav-link">Accueil</Link>
        <Link to="/destinations" className="nav-link">Destinations</Link>
        <Link to="/services" className="nav-link">Services</Link>
        <Link to="/a-propos" className="nav-link">À propos</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>
    </header>
  );
}
