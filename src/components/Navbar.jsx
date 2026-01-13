import React, { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar({ setPage, cartCount }) {
  const [theme, setTheme] = useState("light");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <nav className="navbar">
        <h2 className="logo" onClick={() => setPage("home")}>
          <span>EZ</span> Store
        </h2>
        <ul className="nav-menu">
          <li>
            <button className="nav-btn" onClick={() => setPage("home")}>
              Home
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => setPage("cart")}>
              Cart ({cartCount})
            </button>
          </li>
          <li>
            <button className="nav-btn" onClick={() => setPage("checkout")}>
              Contact
            </button>
          </li>
          <li>
            <button className="nav-btn theme-btn" onClick={toggleTheme}>
              {theme === "light" ? "🌙 Dark" : "☀️ Light"}
            </button>
          </li>
        </ul>
      </nav>

      {/* Hero Section - On ne l'affiche que si on est sur "home" */}
      <section id="home" className="hero">
        <div className="hero-overlay">
          <h1>Welcome to EZ Store</h1>
          <p>
            Discover the finest selection of clothing, accessories, and home
            items. Stylish, elegant, and just for you.
          </p>
          {/* Correction ici : Explore Now doit envoyer vers les produits ou le shop */}
          <button className="hero-btn" onClick={() => setPage("home")}>
            Explore Now
          </button>
        </div>
      </section>

      {showScrollTop && (
        <button className="scroll-top" onClick={scrollTop}>
          ⬆️
        </button>
      )}
    </div>
  );
}