import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { toast } from "react-toastify";
import "../styleCss/Login.css";

function Login({ initialState = "Login" }) {
  const { token, login, register } = useContext(AuthContext);
  const navigate = useNavigate();

  const [state, setState] = useState(initialState);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    try {
      if (state === "Sign up") {
        const res = await register(name, email, password, phone, city, address);
        if (res.success) {
          // Auto-login after successful signup
          const loginRes = await login(email, password);
          if (loginRes.success) {
            navigate("/");
          }
        }
      } else {
        const res = await login(email, password);
        if (res.success) {
          navigate("/");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  // Keep state sync when prop changes
  useEffect(() => {
    setState(initialState);
  }, [initialState]);

  return (
    <div className="login-page">
      {/* Dynamic background shapes */}
      <div className="login-bg-shape login-shape-1"></div>
      <div className="login-bg-shape login-shape-2"></div>

      <div className="login-container">
        <form onSubmit={onSubmitHandler} className="login-form">
          {/* HEADING */}
          <h2 className="login-title">
            {state === "Sign up" ? "Create Account" : "Login"}
          </h2>

          <p className="login-subtitle">
            {state === "Sign up"
              ? "Please sign up to continue"
              : "Login to your account"}
          </p>

          {/* INPUTS */}
          <div className="input-group">
            {state === "Sign up" && (
              <>
                <div className="form-field">
                  <label>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Contact Number</label>
                  <input
                    type="text"
                    placeholder="Enter your contact number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>City</label>
                  <input
                    type="text"
                    placeholder="Enter your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Address</label>
                  <input
                    type="text"
                    placeholder="Enter your address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </>
            )}

            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-field">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          {/* BUTTON */}
          <button type="submit" className="login-btn">
            {state === "Sign up" ? "Create Account" : "Login"}
          </button>

          {/* REDIRECT */}
          {state === "Sign up" ? (
            <p className="redirect-text">
              Already have an account?{" "}
              <span onClick={() => setState("Login")}>Login here</span>
            </p>
          ) : (
            <p className="redirect-text">
              Don’t have an account?{" "}
              <span onClick={() => setState("Sign up")}>Sign up</span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;

