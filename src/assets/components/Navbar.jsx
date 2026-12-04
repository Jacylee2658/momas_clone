import { useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  // menuOpen remembers whether the mobile menu is showing (true) or hidden (false)
  const [menuOpen, setMenuOpen] = useState(false);
  // console.log("Navbar rendered, menuOpen is:", menuOpen);ch

  // Flips the value: false becomes true, true becomes false
  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        <img src="/images/MOBILE LOGO 1.svg" alt="MEMMCOL logo" />
      </a>

      <button
        className="navbar-toggle"
        onClick={toggleMenu}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* If menuOpen is true, the class "open" is added and the menu shows */}
      <nav className={menuOpen ? "navbar-links open" : "navbar-links"}>
        <a href="#home">Home</a>
        <a href="#products">Products</a>
        <a href="#services">Services</a>
        <a href="#media">Media</a>
        <a href="#contact">Contact us</a>
        <a href="#about">About us</a>
        <a href="#contact" className="navbar-cta">Connect with Us</a>
      </nav>
    </header>
  );
}

export default Navbar;