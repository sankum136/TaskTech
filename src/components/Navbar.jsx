import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/tasktech.png";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Left: Logo + Brand */}
        <div className="nav-left">
          <img src={logo} alt="TaskTech logo" className="nav-logo" />
        </div>

        {/* Hamburger (mobile) */}
        <button
          className={`hamburger ${open ? "is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span />
          <span />
          <span />
        </button>

        {/* Links */}
        <ul className={`nav-links ${open ? "is-open" : ""}`}>
          <li><Link to="/" className="nav-link">Task</Link></li>
          <li><Link to="/features" className="nav-link">Features</Link></li>
          <li><Link to="/pricing" className="nav-link">Pricing</Link></li>
          <li><Link to="/contact" className="nav-link">Contact</Link></li>
        </ul>
      </div>
    </header>
  );
}
