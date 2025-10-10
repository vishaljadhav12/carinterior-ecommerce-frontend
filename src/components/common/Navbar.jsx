// `React` must always be imported when using JSX,
// because JSX is converted to React.createElement() behind the scenes.
import React, { useContext, useEffect, useRef } from "react";

// Here we also import three React hooks:
// - useContext: allows us to use values from React's Context API.
// - useEffect: lets us run side effects (like event listeners or API calls) after rendering.
// - useRef: lets us create a "reference" (like a pointer) to directly access/manipulate DOM elements.

// `Link` is a component from react-router-dom.
// It replaces <a> tags when navigating between routes inside a React app
// (so the page does NOT reload, only updates the component).
import { Link } from "react-router-dom";

// Importing AuthContext, which is a React Context created separately.
// This stores authentication-related data (like currentUser and logout function)
// so multiple components can access it without prop drilling.
import AuthContext from "../../context/AuthContext";

// Import Bootstrap CSS for ready-made styling (colors, spacing, responsiveness, etc.)
import "bootstrap/dist/css/bootstrap.min.css";

// Importing icons from react-icons library.
// Each icon is a React component that renders an SVG.
import {
  FaShoppingCart,  // Cart icon
  FaUser,          // User/person icon
  FaHistory,       // History/clock icon
  FaSignOutAlt,    // Logout icon
  FaPlusSquare,    // Add (+) icon
} from "react-icons/fa";

// Importing custom CSS file for navbar-specific styles and animations.
import "../../styles/Navbar.css";

// Get list of admin emails from environment variable
// Example: VITE_APP_ADMIN_EMAILS=sanu@gmail.com,admin@gmail.com
const adminEmails = import.meta.env.VITE_APP_ADMIN_EMAILS?.split(",") || [];

// ================================
// Navbar Component
// ================================
const Navbar = () => {
  // useContext hook:
  // We extract `currentUser` and `logoutAuth` from AuthContext.
  const { currentUser, logoutAuth } = useContext(AuthContext);

  // useRef hook:
  // Creates a reference object (`navRef`) that points to a DOM element.
  const navRef = useRef(null);

  // useEffect hook:
  // Runs once when component mounts to add glowing mouse effect on navbar.
  useEffect(() => {
    const navElement = navRef.current;
    if (!navElement) return;

    const handleMouseMove = (e) => {
      const rect = navElement.getBoundingClientRect();
      const x = e.clientX - rect.left;
      navElement.style.setProperty("--x", `${x}px`);
    };

    navElement.addEventListener("mousemove", handleMouseMove);

    return () => {
      navElement.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  // ================================
  // JSX Render (Return Statement)
  // ================================
  return (
    <nav
      ref={navRef}
      className="navbar navbar-expand-lg navbar-dark-pro shadow-sm animate__fadeInDown fixed-top"
    >
      {/* Glow effect background */}
      <div className="navbar-glow"></div>

      <div className="container-fluid">
        {/* Brand/Logo → navigates to home page */}
        <Link className="navbar-brand fw-bold brand-link text-font" to="/Home">
          E-Commerce
        </Link>

        {/* Button for mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible menu */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {/* Always visible Products link */}
            <li className="nav-item">
              <Link className="nav-link nav-link-pro text-font" to="/products">
                Products
              </Link>
            </li>

            {/* Conditional rendering: show different options for logged-in users */}
            {currentUser ? (
              <>
                {/* Check if current user is admin */}
                {adminEmails.includes(currentUser.email) && (
                  <li className="nav-item">
                    <Link
                      className="nav-link nav-link-pro d-flex align-items-center text-font"
                      to="/product-list"
                    >
                      <FaPlusSquare className="me-2 icon-pro" /> Product List
                    </Link>
                  </li>
                )}

                {/* Cart link */}
                <li className="nav-item">
                  <Link
                    className="nav-link nav-link-pro d-flex align-items-center text-font"
                    to="/carts"
                  >
                    <FaShoppingCart className="me-2 icon-pro" /> Cart
                  </Link>
                </li>

                {/* Orders link */}
                <li className="nav-item">
                  <Link
                    className="nav-link nav-link-pro d-flex align-items-center text-font"
                    to="/orders"
                  >
                    <FaHistory className="me-2 icon-pro" /> Orders
                  </Link>
                </li>

                {/* User dropdown */}
                <li className="nav-item dropdown">
                  <a
                    className="nav-link nav-link-pro dropdown-toggle d-flex align-items-center text-font"
                    href="#"
                    id="navbarDropdown"
                    role="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <FaUser className="me-2 icon-pro" /> Hello,&nbsp;
                    {currentUser.email}
                  </a>

                  <ul
                    className="dropdown-menu dropdown-menu-end dropdown-menu-pro"
                    aria-labelledby="navbarDropdown"
                  >
                    <li>
                      <Link
                        className="dropdown-item dropdown-item-pro text-font"
                        to="/profile"
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <hr className="dropdown-divider" />
                    </li>
                    <li>
                      <button
                        className="dropdown-item dropdown-item-pro text-danger text-font"
                        onClick={logoutAuth}
                      >
                        <FaSignOutAlt className="me-2 icon-pro" /> Logout
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              // If user not logged in → show Login and Register buttons
              <>
                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light nav-btn-pro me-2 text-font"
                    to="/login"
                  >
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    className="btn btn-primary nav-btn-pro text-font"
                    to="/register"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

// Export Navbar component so it can be imported in other files.
export default Navbar;