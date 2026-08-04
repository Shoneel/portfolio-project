export const Social = () => {
  return (
    <div className="home__social">
      <a
        href="https://www.instagram.com"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
      >
        <i className="uil-instagram" aria-hidden="true"></i>
      </a>
      <a
        href="https://dribble.com"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
        aria-label="Dribbble"
      >
        <i className="uil-linkedin-alt" aria-hidden="true"></i>
      </a>
      <a
        href="https://github.com"
        className="home__social-icon"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
      >
        <i className="uil-github-alt" aria-hidden="true"></i>
      </a>
    </div>
  );
};

export default Social;
