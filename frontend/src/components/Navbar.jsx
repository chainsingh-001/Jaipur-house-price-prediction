import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-inner">

        {/* BRAND */}

        <NavLink to="/" className="brand">

          <div className="brand-icon">
            ₹
          </div>

          <div className="brand-text">
            <strong>Jaipur Estate AI</strong>
            <span>House Price Prediction</span>
          </div>

        </NavLink>


        {/* NAVIGATION */}

        <div className="nav-links">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            <span>⌂</span>
            Dashboard
          </NavLink>

          <NavLink
            to="/prediction"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            <span>₹</span>
            Prediction
          </NavLink>

          <NavLink
            to="/analytics"
            className={({ isActive }) =>
              isActive
                ? "nav-link active"
                : "nav-link"
            }
          >
            <span>◆</span>
            Analytics
          </NavLink>

        </div>


        {/* SYSTEM STATUS */}

        <div className="nav-status">

          <span>
            ML System Online
          </span>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;