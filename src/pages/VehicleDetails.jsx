import React from "react";
import { useParams } from "react-router-dom";
import "../styleCss/VehicleDetails.css";
import{vehicles} from "../data/vehiclesDescriptionData";

function VehicleDetails() {

  const { id } = useParams();

  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <div className="vehicle-details-page">
        <h1>Vehicle Not Found</h1>
      </div>
    );
  }

  return (
    <div className="vehicle-details-page">

      {/* HERO */}

      <div className="details-hero">

        <div className="details-overlay"></div>

        <div className="details-hero-content">

          <h1>{vehicle.name}</h1>

          <p>
            Premium comfort and luxury travel experience.
          </p>

        </div>

      </div>

      {/* MAIN */}

      <div className="details-container">

        {/* LEFT */}

        <div className="details-left">

          <div className="details-image">

            <img src={vehicle.image} alt={vehicle.name} />

          </div>

        </div>

        {/* RIGHT */}

        <div className="details-right">

          <span className="vehicle-category">
            {vehicle.category}
          </span>

          <h2>{vehicle.name}</h2>

          <p className="vehicle-description">
            {vehicle.description}
          </p>

          {/* FEATURES */}

          <div className="vehicle-features-details">

            <div className="feature-box">
              <h4>Seats</h4>
              <p>{vehicle.seats}</p>
            </div>

            <div className="feature-box">
              <h4>Fuel</h4>
              <p>{vehicle.fuel}</p>
            </div>

            <div className="feature-box">
              <h4>Transmission</h4>
              <p>{vehicle.transmission}</p>
            </div>

            <div className="feature-box">
              <h4>Rating</h4>
              <p>{vehicle.rating} ⭐</p>
            </div>

          </div>

          {/* PRICE */}

          <div className="price-box">

            <h3>{vehicle.price}</h3>

            <span>Per Day</span>

          </div>

          {/* BOOKING */}

          <div className="booking-box">

            <input type="date" />

            <input type="date" />

            <button>
              Book Now
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default VehicleDetails;