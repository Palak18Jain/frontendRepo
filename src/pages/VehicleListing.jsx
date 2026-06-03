import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../styleCss/VehicleListing.css";
import {vehicles} from "../data/vehiclesDescriptionData";

function VehicleListing() {

  const navigate = useNavigate();

  const { type } = useParams();


  // FILTER VEHICLES

  const filteredVehicles = vehicles.filter(
    (vehicle) => vehicle.category === type
  );

  return (

    <div className="vehicle-listing-page">

      {/* HERO */}

      <div className="listing-hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1>{type}</h1>

          <p>
            Explore our premium collection of {type}
            for safe and comfortable travel.
          </p>

        </div>

      </div>

      {/* VEHICLES */}

      <div className="listing-container">

        <div className="vehicle-grid">

          {filteredVehicles.length > 0 ? (

            filteredVehicles.map((vehicle) => (

              <div
                className="vehicle-card"
                key={vehicle.id}
              >

                {/* IMAGE */}

                <div className="vehicle-image-box">

                  <img
                    src={vehicle.image}
                    alt={vehicle.name}
                  />

                </div>

                {/* CONTENT */}

                <div className="vehicle-content">

                  <h2>{vehicle.name}</h2>

                  <p className="vehicle-description">
                    {vehicle.description}
                  </p>

                  {/* FEATURES */}

                  <div className="vehicle-features">

                    <span>{vehicle.seats}</span>

                    <span>{vehicle.fuel}</span>

                    <span>{vehicle.transmission}</span>

                  </div>

                  {/* PRICE */}

                  <div className="vehicle-bottom">

                    <div className="vehicle-price">
                      {vehicle.price}
                    </div>

                    {/* BUTTON */}

                    <button
                      className="vehicle-btn"
                      onClick={() =>
                        navigate(`/vehicle/${vehicle.id}`)
                      }
                    >
                      View Details
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <div className="no-vehicles">
              No Vehicles Found
            </div>

          )}

        </div>

      </div>

    </div>

  );
}

export default VehicleListing;