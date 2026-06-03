import React from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import "../styleCss/Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      
      {/* HERO SECTION */}
      <div className="contact-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Contact Us</h1>
          <p>
            Get in touch with us for bookings, support, or any other inquiries.
          </p>
        </div>
      </div>

      {/* CONTENT SECTION */}
      <div className="contact-container">
        <div className="contact-grid">
          
          {/* LEFT - CONTACT INFO */}
          <div className="contact-info">
            <span className="badge">Get In Touch</span>
            <h2>We'd Love to Hear From You</h2>
            <p className="intro-text">
              Have questions or want to plan your next journey? Reach out to Alaukik Tours & Travels, and our team will get back to you as soon as possible.
            </p>

            <div className="info-cards">
              
              <div className="info-card">
                <div className="info-icon">
                  <MapPin size={22} />
                </div>
                <div className="info-details">
                  <h3>Office Address</h3>
                  <p>
                    311, 3rd Floor, Apollo Square Mall, <br />
                    Janzeerwala Square, Race Course Road, <br />
                    Indore, Madhya Pradesh 452001
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Phone size={22} />
                </div>
                <div className="info-details">
                  <h3>Phone Number</h3>
                  <p>
                    <a href="tel:+918120558105">+91 81205-58105</a>
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Mail size={22} />
                </div>
                <div className="info-details">
                  <h3>Email Address</h3>
                  <p>
                    <a href="mailto:admin@alaukikofficial.com">admin@alaukikofficial.com</a>
                  </p>
                </div>
              </div>

              <div className="info-card">
                <div className="info-icon">
                  <Clock size={22} />
                </div>
                <div className="info-details">
                  <h3>Office Hours</h3>
                  <p>Mon - Sat: 9:00 AM - 8:00 PM <br />Sunday: Closed</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT - CONTACT FORM */}
          <div className="contact-form-wrapper">
            <div className="contact-form-card">
              <h3>Send Us a Message</h3>
              <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Your Email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
