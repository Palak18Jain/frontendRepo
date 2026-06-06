import { useState, useEffect, useContext, useRef } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { User } from "lucide-react";
import logoImg from "../assets/Alaukik tours logo.png";
import "../styleCss/Navbar.css";

function Navbar() {
  const { token, logout, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle clicking outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Vehicles", path: "/explore-vehicles" },
    { name: "Packages", path: "/packages" },
    { name: "Blogs", path: "/blogs" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  return (
    <header className="navbar-header">
      <nav className="navbar-container">
        {/* LOGO */}
        <NavLink to="/" className="logo">
          <img src={logoImg} alt="Alaukik Tour & Travels" className="logo-img" />
        </NavLink>

        {/* DESKTOP NAV */}
        <ul className="desktop-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </ul>

        {/* DYNAMIC DESKTOP BUTTONS / PROFILE DROPDOWN */}
        <div className="desktop-buttons" style={{ display: "flex", gap: "12px" }}>
          <NavLink to="/book-now" className="login-btn">
            Book Now
          </NavLink>
          {token ? (
            <div className="profile-dropdown-container" ref={dropdownRef}>
              <div
                className="profile-trigger"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <div
                  className="profile-avatar"
                  style={{ display: "flex", justifyContent: "center", alignItems: "center", background: "rgba(5, 5, 140, 0.1)" }}
                >
                  <User size={18} style={{ color: "#05058c" }} />
                </div>
                <span className="profile-name">
                  {user ? user.name.split(" ")[0].toLowerCase() : "user"}
                </span>
                <svg
                  className={`chevron-icon ${showDropdown ? "rotate" : ""}`}
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </div>
              
              {showDropdown && (
                <div className="dropdown-menu">
                  <NavLink
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    My Profile
                  </NavLink>
                  <NavLink
                    to="/my-bookings"
                    className="dropdown-item"
                    onClick={() => setShowDropdown(false)}
                  >
                    My Bookings
                  </NavLink>
                  <hr className="dropdown-divider" />
                  <button
                    onClick={() => {
                      logout();
                      setShowDropdown(false);
                      navigate("/");
                    }}
                    className="dropdown-item logout-item"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <NavLink to="/login" className="login-btn">
              Login
            </NavLink>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          <div className="hamburger">
            <span className={isOpen ? "line line1 active" : "line line1"}></span>
            <span className={isOpen ? "line line2 active" : "line line2"}></span>
            <span className={isOpen ? "line line3 active" : "line line3"}></span>
          </div>
        </button>

        {/* MOBILE MENU */}
        <div className={isOpen ? "mobile-menu open" : "mobile-menu"}>
          <ul className="mobile-nav-links">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  isActive ? "mobile-link active-mobile-link" : "mobile-link"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </ul>

          <div className="mobile-buttons" style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <NavLink
              to="/book-now"
              onClick={() => setIsOpen(false)}
              className="mobile-login-btn"
            >
              Book Now
            </NavLink>
            {token ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "10px 16px", background: "#f9fafb", borderRadius: "12px" }}>
                  <div
                    className="profile-avatar"
                    style={{ width: "40px", height: "40px", display: "flex", justifyContent: "center", alignItems: "center", background: "rgba(5, 5, 140, 0.1)" }}
                  >
                    <User size={22} style={{ color: "#05058c" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#111827" }}>
                      {user ? user.name : "User"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6b7280" }}>
                      {user ? user.email : ""}
                    </div>
                  </div>
                </div>
                
                <NavLink
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="mobile-link"
                  style={{ display: "block" }}
                >
                  My Profile
                </NavLink>
                <NavLink
                  to="/my-bookings"
                  onClick={() => setIsOpen(false)}
                  className="mobile-link"
                  style={{ display: "block" }}
                >
                  My Bookings
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                    navigate("/");
                  }}
                  className="mobile-login-btn"
                  style={{ width: "100%", cursor: "pointer", border: "none", background: "#fee2e2", color: "#dc2626" }}
                >
                  Logout
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="mobile-login-btn"
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
