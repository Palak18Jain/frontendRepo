import React from "react";
import { useNavigate } from "react-router-dom";
import "../styleCss/ExploreVehicles.css";
import {vehicleCategories} from "../data/vehicleCategoriesData";

function ExploreVehicles() {
  const navigate = useNavigate();



  return (
    <div className="explore-page">

      <div className="explore-hero">

        <div className="explore-overlay"></div>

        <div className="explore-hero-content">
          <h1>Our Vehicles</h1>

          <p>
            Choose your perfect ride for comfortable and safe travel.
          </p>
        </div>

      </div>

      <div className="explore-container">

        <div className="explore-grid">

          {vehicleCategories.map((vehicle) => (

            <div
              key={vehicle.id}
              className="explore-card"
              onClick={() => navigate(`/vehicles/${vehicle.query}`)}
            >

              <div className="explore-image-box">
                <img src={vehicle.image} alt={vehicle.title} />
              </div>

              <div className="explore-content">

                <h2>{vehicle.title}</h2>

                <button className="explore-btn">
                  Explore {vehicle.title}
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default ExploreVehicles;