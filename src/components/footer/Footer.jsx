import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <h1 className="footer__title">SHONZI</h1>
        <ul className="footer__list">
          <li>
            <a href="#about" className="footer__link">
              About
            </a>
          </li>
          <li>
            <a href="#skills" className="footer__link">
              Skills
            </a>
          </li>
          <li>
            <a href="#projects" className="footer__link">
              Projects
            </a>
          </li>
        </ul>

        <div className="footer__social">
          <a
            href="https://www.instagram.com"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <i className="bx bxl-instagram" aria-hidden="true"></i>
          </a>
          <a
            href="https://linkedin.com"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <i className="bx bxl-linkedin" aria-hidden="true"></i>
          </a>
          <a
            href="https://github.com"
            className="footer__social-link"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <i className="bx bxl-github" aria-hidden="true"></i>
          </a>
        </div>

        <span className="footer__copy">
          &#169; Shoneel Kumar • All rights reserved • 2023
        </span>
      </div>
    </footer>
  );
};

export default Footer;
