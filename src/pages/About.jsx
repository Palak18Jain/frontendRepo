import React from "react";
import { Link } from "react-router-dom";
import {
  Car,
  Tag,
  Shield,
  Headphones,
  Smile,
  MapPin,
  Calendar,
  Handshake,
  Users,
  Award,
  Check,
} from "lucide-react";

import "../styleCss/About.css";
import {heroSuv, carsDealership, coupleInCar} from "../data/aboutDataImages";


function About() {
    const statsData = [
    {
      icon: <Car size={24} />,
      value: "5000+",
      label: "Vehicles Listed",
    },
    {
      icon: <Smile size={24} />,
      value: "25,000+",
      label: "Happy Customers",
    },
    {
      icon: <MapPin size={24} />,
      value: "100+",
      label: "Cities Covered",
    },
    {
      icon: <Calendar size={24} />,
      value: "10+",
      label: "Years Active",
    },
  ];

   const valuesData = [
    {
      icon: <Shield size={18} />,
      title: "Safety First",
      desc: "Your safety is our top priority. All vehicles are regularly inspected and sanitized.",
    },
    {
      icon: <Handshake size={18} />,
      title: "Transparency",
      desc: "We believe in clear and upfront pricing with no hidden costs.",
    },
    {
      icon: <Users size={18} />,
      title: "Customer Focused",
      desc: "We always try to give the best customer experience possible.",
    },
    {
      icon: <Award size={18} />,
      title: "Quality Assured",
      desc: "Premium service and properly maintained vehicles every time.",
    },
  ];

   const whyChooseData = [
    "Easy booking in just a few clicks",
    "Flexible rental packages",
    "Self-drive or chauffeur options",
    "Airport pick-up & drop-off",
    "Hassle-free cancellation policy",
    "Secure payments and confirmation",
  ];


  return (
    <div className="about-page">

      {/* HERO SECTION */}
      <section className="section">
        <div className="container hero-grid">

          {/* LEFT */}
          <div>

            <div className="top-heading">
              About Us
            </div>

            <h1 className="section-title">
              Your Journey,
              <br />
              <span>Our Priority.</span>
            </h1>

            <p className="section-text">
              Alaukik Tour & Travels is more than just a vehicle rental
              service — we are your trusted travel partner providing safe,
              reliable and affordable journeys.
            </p>

            <div className="hero-buttons">

              <a href="#who-we-are" className="primary-btn">
                Learn More
              </a>

              <Link to="/vehicles" className="secondary-btn">
                View Vehicles
              </Link>

            </div>
          </div>

          {/* RIGHT */}
          <div className="hero-image">
            <img src={heroSuv} alt="SUV" />
          </div>

        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="section" id="who-we-are">

        <div className="container about-grid">

          {/* IMAGE */}
          <div className="about-image">
            <img src={carsDealership} alt="Cars" />
          </div>

          {/* CONTENT */}
          <div>

            <div className="top-heading">
              Who We Are
            </div>

            <h2 className="about-title">
              Driven by Trust.
              <br />
              <span>Powered by Service.</span>
            </h2>

            <p className="section-text">
              Founded with a vision to simplify mobility, Alaukik Tour &
              Travels has become a trusted name in vehicle rental.
            </p>

            <p className="section-text">
              We deliver hassle-free rental experiences with transparent
              pricing and excellent customer support.
            </p>

            {/* FEATURES */}
            <div className="feature-grid">

              <div className="feature-box">
                <div className="feature-icon">
                  <Car size={22} />
                </div>

                <div>
                  <h4>Wide Range</h4>
                  <p>From economy to luxury SUVs.</p>
                </div>
              </div>

              <div className="feature-box">
                <div className="feature-icon">
                  <Tag size={22} />
                </div>

                <div>
                  <h4>Best Rates</h4>
                  <p>Competitive transparent pricing.</p>
                </div>
              </div>

              <div className="feature-box">
                <div className="feature-icon">
                  <Shield size={22} />
                </div>

                <div>
                  <h4>Safe & Reliable</h4>
                  <p>Fully inspected premium fleet.</p>
                </div>
              </div>

              <div className="feature-box">
                <div className="feature-icon">
                  <Headphones size={22} />
                </div>

                <div>
                  <h4>24/7 Support</h4>
                  <p>Always here to help you.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">

        <div className="container">

          <div className="stats-grid">

            {statsData.map((item, index) => (

              <div className="stat-card" key={index}>

                <div className="stat-icon">
                  {item.icon}
                </div>

                <h3>{item.value}</h3>

                <p>{item.label}</p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* VALUES */}
      <section className="section">

        <div className="container">

          <div className="values-grid">

            {/* OUR VALUES */}
            <div className="value-card">

              <div className="top-heading">
                Our Values
              </div>

              <h2>What We Stand For</h2>

              {valuesData.map((item, index) => (

                <div className="value-item" key={index}>

                  <div className="value-icon">
                    {item.icon}
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                  </div>

                </div>

              ))}

            </div>

            {/* WHY CHOOSE */}
            <div className="value-card">

              <div className="top-heading">
                Why Choose Us?
              </div>

              <h2>The Difference</h2>

              <div className="choose-list">

                {whyChooseData.map((item, index) => (

                  <div className="choose-item" key={index}>

                    <div className="check-icon">
                      <Check size={14} />
                    </div>

                    <p>{item}</p>

                  </div>

                ))}

              </div>

            </div>

            {/* GUARANTEE */}
            <div className="value-card">

              <div className="guarantee-image">
                <img src={coupleInCar} alt="Couple" />
              </div>

              <div className="guarantee-content">

                <div className="top-heading">
                  Our Guarantee
                </div>

                <h2>Our Promise</h2>

                <p className="quote">
                  "We promise to deliver more than just a ride. We deliver
                  comfort, reliability and unforgettable memories."
                </p>

                <div className="team-line">
                  <div></div>
                  <span>The Alaukik Tours Team</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default About;