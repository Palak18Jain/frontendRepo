import React, { createContext, useState, useEffect } from "react";
import { loginUser, registerUser, getProfile, updateProfile } from "../api/authApi";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchProfile = async (currentToken = token) => {
    if (!currentToken) return;
    try {
      setLoading(true);
      const response = await getProfile();
      if (response.data.success) {
        setUser(response.data.user);
      } else {
        logout();
      }
    } catch (error) {
      console.error("Fetch profile error:", error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchProfile(token);
    } else {
      setUser(null);
    }
  }, [token]);

  const login = async (email, password) => {
    try {
      const response = await loginUser({ email, password });
      if (response.data.success) {
        const receivedToken = response.data.token;
        localStorage.setItem("token", receivedToken);
        setToken(receivedToken);
        setUser(response.data.user);
        toast.success(response.data.message || "Logged in successfully!");
        return { success: true };
      } else {
        toast.error(response.data.message || "Login failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "Login failed. Please try again.";
      toast.error(errMsg);
      return { success: false, message: errMsg };
    }
  };

  const register = async (name, email, password, phone, city, address) => {
    try {
      const response = await registerUser({ name, email, password, phone, city, address });
      if (response.data.success) {
        toast.success(response.data.message || "Registration successful! Please login.");
        return { success: true };
      } else {
        toast.error(response.data.message || "Registration failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "Registration failed. Please try again.";
      toast.error(errMsg);
      return { success: false, message: errMsg };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setUser(null);
    toast.info("Logged out successfully");
  };

  const updateProfileDetails = async (name, phone, city, address) => {
    try {
      const response = await updateProfile({ name, phone, city, address });
      if (response.data.success) {
        toast.success(response.data.message || "Profile updated successfully!");
        // Refresh profile data on success
        if (token) {
          const profileRes = await getProfile();
          if (profileRes.data.success) {
            setUser(profileRes.data.user);
          }
        }
        return { success: true };
      } else {
        toast.error(response.data.message || "Update failed");
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || "Update failed. Please try again.";
      toast.error(errMsg);
      return { success: false, message: errMsg };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        setToken,
        user,
        setUser,
        loading,
        login,
        register,
        logout,
        updateProfile: updateProfileDetails,
        fetchProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
