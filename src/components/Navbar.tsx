import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <h2>SoalKuliahHub</h2>
          </Link>

          <div className="navbar-menu">
            <Link to="/" className="navbar-link">
              Home
            </Link>
            <Link to="/admin" className="navbar-link">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
