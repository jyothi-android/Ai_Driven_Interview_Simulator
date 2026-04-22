// src/components/Navbar.js
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Check if current page is login or register
  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 className="logo">AI Interview</h2>
      </div>

      <div className="navbar-right">
        {/* ✅ Show Login/Register on auth pages only */}
        {isAuthPage ? (
          <>
            <Link to="/login" className="nav-link">
              Login
            </Link>
            <Link to="/register" className="nav-link">
              Register
            </Link>
          </>
        ) : (
          <>
            {/* ✅ After Login — show main menu */}
            <Link to="/dashboard" className="nav-link">
              Dashboard
            </Link>
            <Link to="/questions" className="nav-link">
              Questions
            </Link>
            <Link to="/upgrade" className="nav-link">
              Upgrade
            </Link>
            <Link to="/how-it-works" className="nav-link">
              How it Works?
            </Link>

            {/* ✅ Profile avatar */}
            {user && (
              <div className="profile-section">
                {user.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt="Profile"
                    className="profile-img"
                  />
                ) : (
                  <div className="profile-circle">
                    {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
