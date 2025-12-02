import React from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/lunalunch-logo.png";

function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="app-root">
      <header className="app-header">
        
        <div className="logo-area">
  <img src={Logo} alt="LunaLunch logo" className="logo-moon" />
  <span className="logo-text">LUNALUNCH</span>
</div>

        <nav className="nav-links">
          <Link
            to="/"
            className={location.pathname === "/" ? "nav-link active" : "nav-link"}
          >
            Home
          </Link>
          <Link
            to="/signin"
            className={location.pathname === "/signin" ? "nav-link active" : "nav-link"}
          >
            Sign-In
          </Link>
        </nav>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <p>© {new Date().getFullYear()} LunaLunch · Designed for overnight healthcare staff</p>
      </footer>
    </div>
  );
}

export default Layout;