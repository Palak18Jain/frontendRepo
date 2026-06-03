import React from "react";
import "../styleCss/Packages.css";
import { packagesData } from "../data/packageData";

function Packages() {


  return (
    <div className="packages-page"> 

      {/* HERO SECTION */}
      <div className="packages-hero">
        <div className="packages-overlay"></div>

        <div className="packages-hero-content">
          <h1>Travel Packages</h1>
          <p>
            Discover amazing destinations with our premium travel packages.
          </p>
        </div>
      </div>

      {/* PACKAGES SECTION */}
      <div className="packages-container">

        <div className="packages-grid">
          {packagesData.map((pkg) => (
            <div className="package-card" key={pkg.id}>

              <div className="package-image-box">
                <img src={pkg.image} alt={pkg.title} />
              </div>

              <div className="package-content">

                <div className="package-top">
                  <h2>{pkg.title}</h2>
                  <span>{pkg.duration}</span>
                </div>

                <p>{pkg.description}</p>

                <div className="package-bottom">
                  <h3>{pkg.price}</h3>

                  <button className="package-btn">
                    Book Now
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Packages;