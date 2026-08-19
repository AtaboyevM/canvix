import React from "react";
import { Link } from "react-router-dom";
import "./header.css";
import logo from "../../assets/canvixlogo.png";

const Header = () => {
  return (
    <div>
      <header className="header">
        <div className="Head-logo">
          <img src={logo} alt="Logo" className="logo" />
          <h1 className="header-title">Canvix</h1>
        </div>

        <nav className="header-nav">
          <Link to="/" className="navlink">
            Home
          </Link>
          <Link to="/about" className="navlink">
            About
          </Link>
          <Link to="/contact" className="navlink">
            Contact
          </Link>
        </nav>

        <button className="header-btn">Get In Touch</button>
      </header>
    </div>
  );
};

export default Header;
