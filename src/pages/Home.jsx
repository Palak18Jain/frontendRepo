import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styleCss/Home.css";
import {heroImages} from "../data/heroImage";
import {vehicleCategories} from "../data/vehicleCategoriesData";

function Home() {

  const [currentImage, setCurrentImage] = useState(0);

  // AUTO SLIDER
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) =>
        prev === heroImages.length - 1 ? 0 : prev + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);



  return (
    <div className="home-page">

      {/* HERO SECTION */}
      <section
        className="hero-section"
        style={{
          backgroundImage: `url(${heroImages[currentImage]})`,
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-badge">
            Premium Tours & Travels
          </span>

          <h1>
            Travel In Comfort <br />
            With Alaukik Tours & Travels
          </h1>

          <p>
            Premium vehicles, trusted drivers and unforgettable journeys.
            Experience luxury travel with affordable pricing.
          </p>

          <div className="hero-buttons">

            <Link to="/vehicles" className="primary-btn">
              Explore Vehicles
            </Link>

            <Link to="/packages" className="secondary-btn">
              View Packages
            </Link>

          </div>

        </div>

        {/* HERO DOTS */}
        <div className="hero-dots">
          {heroImages.map((_, index) => (
            <span
              key={index}
              className={currentImage === index ? "dot active-dot" : "dot"}
            ></span>
          ))}
        </div>

      </section>

      {/* EXPLORE VEHICLES */}
      <section className="explore-section">

        <div className="container">

          <div className="section-title">
            <h2>Explore Our Vehicles</h2>

            <p>
              Choose the perfect vehicle for your next journey.
            </p>
          </div>

          <div className="home-vehicle-grid">

            {vehicleCategories.map((vehicle, index) => (
              <Link
                to={vehicle.path}
                className="home-vehicle-card"
                key={index}
              >

                <div className="home-vehicle-image">
                  <img src={vehicle.image} alt={vehicle.title} />
                </div>

                <div className="home-vehicle-info">

                  <h3>{vehicle.title}</h3>

                  <button>
                    Explore Now
                  </button>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      {/* SEARCH VEHICLE */}
      <section className="search-section">

        <div className="container">

          <div className="search-title">
            <h2>Search Your Perfect Vehicle</h2>
          </div>

          <div className="search-box">

            <div className="search-item">

              <label>Vehicle Type</label>

              <select>
                <option>Choose Vehicle</option>
                <option>Cars</option>
                <option>Bikes</option>
                <option>Scooters</option>
                <option>Mini Vans</option>
              </select>

            </div>

            <div className="search-item">

              <label>Pickup Location</label>

              <input type="text" placeholder="Enter Location" />

            </div>

            <div className="search-item">

              <label>Pickup Date</label>

              <input type="date" />

            </div>

            <div className="search-item">

              <label>Return Date</label>

              <input type="date" />

            </div>

            <button className="search-btn">
              Search Vehicle
            </button>

          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section className="services-section">

        <div className="container">

          <div className="section-title">

            <h2>Our Premium Services</h2>

            <p>
              We provide premium travel services with comfort and safety.
            </p>

          </div>

          <div className="services-grid">

            <div className="service-card">

              <div className="service-icon">🚗</div>

              <h3>Luxury Fleet</h3>

              <p>
                Premium and well-maintained luxury cars for every trip.
              </p>

            </div>

            <div className="service-card">

              <div className="service-icon">🗺️</div>

              <h3>Tour Packages</h3>

              <p>
                Amazing travel packages for your perfect holidays.
              </p>

            </div>

            <div className="service-card">

              <div className="service-icon">🛎️</div>

              <h3>24/7 Support</h3>

              <p>
                Dedicated support team always available for you.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ABOUT PREVIEW */}
      <section className="about-preview">

        <div className="container">

          <div className="about-grid">

            <div className="about-image">

              <img
                src="https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop"
                alt=""
              />

            </div>

            <div className="about-content">

              <span>About Us</span>

              <h2>
                Trusted Travel Partner For Comfortable Journeys
              </h2>

              <p>
                Alaukik Tours & Travels offers luxury cars, bikes,
                scooters and travel packages with trusted service,
                affordable pricing and premium comfort.
              </p>

              <Link to="/about" className="about-btn">
                Learn More
              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* REVIEWS */}
      <section className="reviews-section">

        <div className="container">

          <div className="section-title">

            <h2>What Our Customers Say</h2>

            <p>
              Trusted by thousands of happy travelers.
            </p>

          </div>

          <div className="reviews-grid">

            <div className="review-card">

              <div className="review-top">

                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt=""
                />

                <div>
                  <h4>Rahul Sharma</h4>
                  <span>Delhi</span>
                </div>

              </div>

              <p>
                “Amazing experience with Alaukik Tours & Travels.
                The car was super clean and comfortable.”
              </p>

            </div>

            <div className="review-card">

              <div className="review-top">

                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt=""
                />

                <div>
                  <h4>Pooja Patel</h4>
                  <span>Ahmedabad</span>
                </div>

              </div>

              <p>
                “Very professional service and affordable pricing.
                Highly recommended for family trips.”
              </p>

            </div>

            <div className="review-card">

              <div className="review-top">

                <img
                  src="https://randomuser.me/api/portraits/men/75.jpg"
                  alt=""
                />

                <div>
                  <h4>Aman Verma</h4>
                  <span>Mumbai</span>
                </div>

              </div>

              <p>
                “Booking process was smooth and the vehicle quality
                exceeded expectations.”
              </p>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Home;