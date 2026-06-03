import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { User } from "lucide-react";
import "../styleCss/Profile.css";

function Profile() {
  const { token, user, logout, updateProfile, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  const toggleEdit = () => {
    if (isEditing) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setCity(user.city || "");
      setAddress(user.address || "");
    }
    setIsEditing(!isEditing);
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, [token, navigate]);

  // Sync state with user data
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPhone(user.phone || "");
      setCity(user.city || "");
      setAddress(user.address || "");
    }
  }, [user]);

  if (loading && !user) {
    return (
      <div className="profile-page" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <h2>Loading Profile...</h2>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSave = async () => {
    if (!name.trim()) {
      alert("Name is required");
      return;
    }
    const res = await updateProfile(name, phone, city, address);
    if (res.success) {
      setIsEditing(false);
    }
  };

  return (
    <div className="profile-page">
      {/* PROFILE CONTAINER */}
      <section className="profile-section">
        <div className="profile-container">
          {/* LEFT SIDE */}
          <div className="profile-left">
            <div className="profile-image-box" style={{ display: "flex", justifyContent: "center", alignItems: "center", background: "rgba(5, 5, 140, 0.05)" }}>
              <User size={80} style={{ color: "#05058c" }} />
            </div>
            <h2>{user.name}</h2>
            <span className="profile-tag">
              {user.role === "admin" ? "Admin Member" : "Premium Member"}
            </span>
            <button 
              className={`edit-profile-btn ${isEditing ? "active" : ""}`}
              onClick={toggleEdit}
            >
              {isEditing ? "Cancel Edit" : "Edit Profile"}
            </button>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="profile-right">
            <div className="profile-card">
              <div className="profile-card-title">
                Account Details
              </div>

              <div className="profile-details-grid">
                {/* NAME */}
                <div className="profile-detail-item">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    readOnly={!isEditing}
                    style={isEditing ? { borderColor: "var(--color-gold)", background: "rgba(255, 255, 255, 0.05)" } : {}}
                  />
                </div>

                {/* EMAIL */}
                <div className="profile-detail-item">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={user.email}
                    readOnly
                    disabled
                    style={{ opacity: 0.7 }}
                  />
                </div>

                {/* CONTACT */}
                <div className="profile-detail-item">
                  <label>Contact Number</label>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    readOnly={!isEditing}
                    style={isEditing ? { borderColor: "var(--color-gold)", background: "rgba(255, 255, 255, 0.05)" } : {}}
                  />
                </div>

                {/* CITY */}
                <div className="profile-detail-item">
                  <label>City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    readOnly={!isEditing}
                    style={isEditing ? { borderColor: "var(--color-gold)", background: "rgba(255, 255, 255, 0.05)" } : {}}
                  />
                </div>

                {/* ADDRESS */}
                <div className="profile-detail-item full-width">
                  <label>Address</label>
                  <textarea
                    rows="4"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    readOnly={!isEditing}
                    style={isEditing ? { borderColor: "var(--color-gold)", background: "rgba(255, 255, 255, 0.05)" } : {}}
                  ></textarea>
                </div>
              </div>

              {/* BUTTONS */}
              {isEditing && (
                <div className="profile-bottom-buttons">
                  <button className="save-btn" onClick={handleSave}>
                    Save Changes
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Profile;