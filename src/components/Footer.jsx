import { Link } from "react-router-dom";

function Footer() {
  const whatsappNumber = "919527789842";

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <div className="footer-logo">
            🎓 Campus<span>Connect</span>
          </div>

          <p>
            Empowering students to discover skills, careers,
            internships and opportunities.
          </p>

          <div className="social-icons">
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              💬
            </a>

            <a
              href="mailto:sanikabobade5@gmail.com"
              aria-label="Email"
            >
              ✉️
            </a>

            <a
              href="tel:+919527789842"
              aria-label="Call"
            >
              📞
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/jobs">Jobs & Internships</Link>
          <Link to="/skills">Skills</Link>
          <Link to="/roadmap">Career Roadmap</Link>
        </div>

        <div className="footer-column">
          <h3>Resources</h3>

          <Link to="/quiz">Skill Quiz</Link>
          <Link to="/resume">Resume Builder</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/saved-jobs">Saved Jobs</Link>
        </div>

        <div className="footer-column">
          <h3>Company</h3>

          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
          <Link to="/login">Login</Link>
          <Link to="/signup">Create Account</Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} CampusConnect. All rights reserved.
        </p>

        <p>
          Made with ❤️ for students
        </p>
      </div>

    </footer>
  );
}

export default Footer;