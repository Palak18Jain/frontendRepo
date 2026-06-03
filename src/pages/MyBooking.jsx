import React from "react";
import "../styleCss/MyBookings.css";

function MyBookings() {
  const bookings = [
    {
      id: 1,
      vehicle: "Toyota Fortuner",
      image:
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=1200&auto=format&fit=crop",
      pickup: "Delhi",
      drop: "Jaipur",
      date: "15 June 2026",
      price: "₹4,500",
      status: "Completed",
    },

    {
      id: 2,
      vehicle: "Royal Enfield",
      image:
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop",
      pickup: "Ahmedabad",
      drop: "Udaipur",
      date: "20 June 2026",
      price: "₹1,500",
      status: "Upcoming",
    },

    {
      id: 3,
      vehicle: "Honda Activa",
      image:
        "https://images.unsplash.com/photo-1622185135505-2d795003994a?q=80&w=1200&auto=format&fit=crop",
      pickup: "Mumbai",
      drop: "Pune",
      date: "28 June 2026",
      price: "₹700",
      status: "Cancelled",
    },
  ];

  return (
    <div className="my-booking-page">



      {/* BOOKINGS */}
      <div className="booking-container">

        {bookings.map((booking) => (
          <div className="booking-card" key={booking.id}>

            {/* IMAGE */}
            <div className="booking-image">
              <img src={booking.image} alt={booking.vehicle} />
            </div>

            {/* CONTENT */}
            <div className="booking-content">

              <div className="booking-top">

                <div>
                  <h2>{booking.vehicle}</h2>

                  <span
                    className={`booking-status ${
                      booking.status.toLowerCase()
                    }`}
                  >
                    {booking.status}
                  </span>
                </div>

                <h3>{booking.price}</h3>

              </div>

              <div className="booking-details">

                <div className="booking-detail-box">
                  <p>Pickup</p>
                  <h4>{booking.pickup}</h4>
                </div>

                <div className="booking-detail-box">
                  <p>Drop</p>
                  <h4>{booking.drop}</h4>
                </div>

                <div className="booking-detail-box">
                  <p>Date</p>
                  <h4>{booking.date}</h4>
                </div>

              </div>

              <div className="booking-buttons">

                <button className="view-btn">
                  View Details
                </button>

                <button className="cancel-btn">
                  Cancel Booking
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default MyBookings;