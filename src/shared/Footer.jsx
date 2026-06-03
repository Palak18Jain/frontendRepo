import { Link } from "react-router-dom";
import "../styleCss/Footer.css";

function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Vehicles", path: "/vehicles" },
    { name: "Terms & Conditions", path: "/terms" },
    { name: "Contact Us", path: "/contact" },
  ];

  const vehicles = [
    { name: "Car Rental", path: "/vehicles" },
    { name: "Bike Rental", path: "/vehicles" },
    { name: "Scooter Rental", path: "/vehicles" },
    { name: "Mini Van Rental", path: "/vehicles" },
  ];

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* NEWSLETTER */}
        {/* <div className="newsletter-section">
          <div className="newsletter-content">

            <div className="newsletter-text">
              <h3>Ready for your next adventure?</h3>

              <p>
                Subscribe to our newsletter for exclusive travel deals,
                vehicle updates, and recommendations.
              </p>
            </div>

            <form
              className="newsletter-form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <button type="submit">
                Subscribe
              </button>
            </form>

          </div>
        </div> */}

        {/* MAIN GRID */}
        <div className="footer-grid">

          {/* BRAND */}
          <div className="footer-brand">

            <Link to="/" className="footer-logo">
              <div className="logo-top">

                <span className="logo1-blue">
                  Al
                </span>

                <span className="logo1-gold">
                  au
                </span>

                <span className="logo1-blue">
                  kik
                </span>


              </div>
              <div><span className="logo-sub">
                TOUR AND TRAVELS
              </span>
              </div>
            </Link>

            <p className="brand-text">
              Alaukik Tour & Travels is your trusted partner for renting the
              perfect vehicle. We offer premium comfort, safety, and
              affordability all in one place.
            </p>

            {/* SOCIAL ICONS */}
            <div className="social-icons">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle facebook"
              >
                F
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle instagram"
              >
                I
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle twitter"
              >
                X
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle linkedin"
              >
                in
              </a>

            </div>

          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="footer-title">Quick Links</h3>

            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link to={link.path}>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* VEHICLES */}
          <div>
            <h3 className="footer-title">Vehicles</h3>

            <ul className="footer-links">
              {vehicles.map((vehicle, index) => (
                <li key={index}>
                  <Link to={vehicle.path}>
                    {vehicle.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="footer-title">Contact Us</h3>

            <ul className="contact-list">

              <li>
                <span className="contact-icon">📍</span>

                <span>
                  311, 3rd Floor, Apollo Square Mall,
                  Janzeerwala Square, Race Course Road,
                  Indore MP 452001
                </span>
              </li>

              <li>
                <span className="contact-icon">📞</span>

                <a href="tel:+918120558105">
                  +91 81205-58105
                </a>
              </li>

              <li>
                <span className="contact-icon">✉️</span>

                <a href="mailto:admin@alaukikofficial.com">
                  admin@alaukikofficial.com
                </a>
              </li>

            </ul>
          </div>

        </div>

      </div>

      {/* BOTTOM FOOTER */}
      <div className="bottom-footer">

        <div className="bottom-footer-container">

          <p>
            © 2026 Alaukik Tour & Travels. All Rights Reserved.
          </p>

          <div className="bottom-links">

            <Link to="/terms">
              Terms & Conditions
            </Link>

            <Link to="/privacy-policy">
              Privacy Policy
            </Link>

            <Link to="/cancellation-policy">
              Cancellation Policy
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;