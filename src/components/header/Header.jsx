import { useEffect, useState } from "react";
import "./header.css";

const navItems = [
  { href: "#home", icon: "uil-estate", label: "Home" },
  { href: "#about", icon: "uil-user", label: "About" },
  { href: "#skills", icon: "uil-file-alt", label: "Skills" },
  { href: "#services", icon: "uil-briefcase-alt", label: "Services" },
  { href: "#portfolio", icon: "uil-scenery", label: "Portfolio" },
  { href: "#contact", icon: "uil-message", label: "Contact" },
];

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#home");

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode");
    setDarkMode(savedMode === "true");
  }, []);

  useEffect(() => {
    document.body.classList.toggle("dark-theme", darkMode);
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  return (
    <header className="header">
      <nav className="nav container" aria-label="Primary">
        <a href="#home" className="nav__logo">
          SHONZI
        </a>

        <div
          id="primary-navigation"
          className={menuOpen ? "nav__menu show-menu" : "nav__menu"}
          aria-hidden={!menuOpen}
        >
          <ul className="nav__list grad">
            {navItems.map((item) => (
              <li className="nav__item" key={item.href}>
                <a
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.href);
                    setMenuOpen(false);
                  }}
                  className={
                    activeNav === item.href
                      ? "nav__link active-link"
                      : "nav__link"
                  }
                >
                  <i className={`uil ${item.icon} nav__icon`} aria-hidden="true" />
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="nav__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
          >
            <i className="uil uil-times" aria-hidden="true" />
          </button>
        </div>

        <div className="nav__buttons">
          <button
            type="button"
            className="change-theme"
            id="dark-mode-toggle"
            onClick={() => setDarkMode((value) => !value)}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            <i className="uil uil-moonset" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="nav__toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <i className="uil uil-apps" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
