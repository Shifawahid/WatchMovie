import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import logo from "../assets/icons/movie-mark.svg";
import Button from "./Button";

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar__content">
        <NavLink to="/" className="navbar__brand">
          <img src={logo} alt="MovieWork logo" className="navbar__logo" />
          <span>MovieWork</span>
        </NavLink>

        <nav className="navbar__links">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "navbar__link navbar__link--active" : "navbar__link"
            }
          >
            Home
          </NavLink>
          {isAuthenticated ? (
            <NavLink
              to="/browse"
              className={({ isActive }) =>
                isActive ? "navbar__link navbar__link--active" : "navbar__link"
              }
            >
              Browse
            </NavLink>
          ) : null}
          <NavLink
            to="/about"
            className={({ isActive }) =>
              isActive ? "navbar__link navbar__link--active" : "navbar__link"
            }
          >
            About
          </NavLink>
        </nav>

        <div className="navbar__actions">
          {isAuthenticated ? (
            <>
              <div className="navbar__user">
                <span className="navbar__avatar">{user?.name?.slice(0, 1)?.toUpperCase() || "D"}</span>
                <div>
                  <p>{user?.name}</p>
                  <small>{user?.email}</small>
                </div>
              </div>
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <Button variant="primary" onClick={() => navigate("/login")}>
              Sign In
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
