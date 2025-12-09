import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img
            src="/logo.png"
            alt="Tamil Nadu Government Logo"
            className="logo-icon"
          />
          <span className="logo-text-main">PeopleFirst</span>
        </Link>

        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className={`navbar-link ${isActive("/")}`}>
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/schemes"
              className={`navbar-link ${isActive("/schemes")}`}
            >
              Schemes
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/eligibility"
              className={`navbar-link ${isActive("/eligibility")}`}
            >
              Eligibility Checker
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/documents"
              className={`navbar-link ${isActive("/documents")}`}
            >
              Documents
            </Link>
          </li>
          <li className="navbar-item">
            <Link
              to="/contact"
              className={`navbar-link ${isActive("/contact")}`}
            >
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
