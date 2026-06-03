import { useState } from "react";
import "../styleCss/Terms.css";

function Terms() {
  const [accepted, setAccepted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [activeSection, setActiveSection] = useState("intro");

  const sections = [
    {
      id: "intro",
      title: "1. Introduction & Acceptance of Terms",
      content: (
        <>
          <p>
            Welcome to <strong>Alaukik Tours & Travels</strong>. By accessing our services, renting our vehicles, or booking trips, you agree to comply with and be bound by these Terms and Conditions.
          </p>

          <p>
            If you do not agree with any part of these terms, you must not use our services.
          </p>
        </>
      ),
    },
    {
      id: "booking",
      title: "2. Vehicle Booking & Verification",
      content: (
        <>
          <p>
            All bookings are subject to availability and verification.
          </p>

          <p>
            Customers must provide valid ID proof and driving license.
          </p>
        </>
      ),
    },
    {
      id: "rates",
      title: "3. Rental Period, Rates & Payments",
      content: (
        <>
          <p>
            Rental charges are calculated on a 24-hour basis.
          </p>

          <ul>
            <li>Payments must be completed before the trip.</li>
            <li>Fuel costs are customer responsibility.</li>
            <li>Toll and parking charges are extra.</li>
          </ul>
        </>
      ),
    },
    {
      id: "cancellation",
      title: "4. Cancellation & Refunds",
      content: (
        <>
          <ul>
            <li>48+ Hours: Full refund</li>
            <li>24-48 Hours: 50% refund</li>
            <li>Under 24 Hours: No refund</li>
          </ul>
        </>
      ),
    },
    {
      id: "usage",
      title: "5. Driver Rules",
      content: (
        <>
          <p>
            Driver must be above 21 years old with valid license.
          </p>

          <p>
            Drunk driving and illegal activities are strictly prohibited.
          </p>
        </>
      ),
    },
    {
      id: "liability",
      title: "6. Damages & Insurance",
      content: (
        <>
          <p>
            The renter is responsible for any damages caused during the rental period.
          </p>

          <p>
            Accidents must be reported immediately to support team.
          </p>
        </>
      ),
    },
  ];

  const handleScrollTo = (id) => {
    setActiveSection(id);

    const element = document.getElementById(id);

    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  const handleAcceptTerms = (e) => {
    e.preventDefault();

    if (accepted) {
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
      }, 4000);
    } else {
      alert("Please accept terms first.");
    }
  };

  return (
    <div className="terms-page">

      {/* HERO SECTION */}
      <section className="terms-hero">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-subtitle">
            Legal & Guidelines
          </span>

          <h1>Terms & Conditions</h1>

          <p>
            Please read all terms carefully before booking vehicles.
          </p>
        </div>
      </section>

      {/* SUCCESS MESSAGE */}
      {showSuccess && (
        <div className="success-alert">
          <div className="success-icon">✓</div>

          <div className="success-text">
            <h4>Terms Accepted Successfully</h4>
            <p>Thank you for accepting our terms.</p>
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <div className="terms-container">

        {/* SIDEBAR */}
        <aside className="terms-sidebar">
          <div className="sidebar-box">

            <h3>Table of Contents</h3>

            <nav>
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => handleScrollTo(sec.id)}
                  className={
                    activeSection === sec.id
                      ? "sidebar-btn active"
                      : "sidebar-btn"
                  }
                >
                  {sec.title}
                </button>
              ))}
            </nav>

          </div>
        </aside>

        {/* CONTENT */}
        <main className="terms-content">

          <div className="terms-card">
            {sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="terms-section"
              >
                <h2>{sec.title}</h2>

                <div className="section-content">
                  {sec.content}
                </div>
              </section>
            ))}
          </div>

          {/* ACCEPT BOX */}
          <form
            onSubmit={handleAcceptTerms}
            className="accept-box"
          >

            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={accepted}
                onChange={(e) => setAccepted(e.target.checked)}
              />

              <div className="checkbox-text">
                <span>I accept all Terms & Conditions</span>

                <p>
                  By checking this box, you agree to our policies.
                </p>
              </div>
            </label>

            <button
              type="submit"
              className={accepted ? "submit-btn active-btn" : "submit-btn"}
            >
              Submit Acknowledgment
            </button>

          </form>

        </main>

      </div>
    </div>
  );
}

export default Terms;
