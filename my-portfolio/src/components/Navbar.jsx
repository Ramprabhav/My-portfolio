import React from "react";
import "./navbar.css";

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const scrollToSection = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="navbar">
      <div className="nav-left">
        <h2 className="logo">Ramprabhav</h2>
      </div>

      <ul className="nav-links">
        <li onClick={() => scrollToSection("about")}>About</li>
        <li onClick={() => scrollToSection("projects")}>Projects</li>
        <li onClick={() => scrollToSection("skills")}>Skills</li>
        <li onClick={() => scrollToSection("contact")}>Contact</li>
      </ul>

      <div className="nav-right">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="resume-btn"
        >
          Resume
        </a>

        <button onClick={toggleDarkMode} className="dark-btn">
          {darkMode ? "Light" : "Dark"} Mode
        </button>
      </div>
    </header>
  );
};

export default Navbar;
