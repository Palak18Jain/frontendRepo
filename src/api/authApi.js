import axios from "axios";

const BASE_URL =
  "http://localhost/AlaukikToursAndTravels/backend/routes";

export const registerUser = async (userData) => {
  return axios.post(
    `${BASE_URL}/auth.php?action=register`,
    userData
  );
};

export const loginUser = async (userData) => {
  return axios.post(
    `${BASE_URL}/login.php`,
    userData
  );
};

export const getProfile = async () => {
  const token = localStorage.getItem("token");

  return axios.get(
    `${BASE_URL}/profile.php`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const updateProfile = async (userData) => {
  const token = localStorage.getItem("token");

  return axios.post(
    `${BASE_URL}/update-profile.php`,
    userData,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const forgotPassword = async (emailData) => {
  return axios.post(
    `${BASE_URL}/auth.php?action=forgot-password`,
    emailData
  );
};

export const verifyOtp = async (otpData) => {
  return axios.post(
    `${BASE_URL}/auth.php?action=verify-otp`,
    otpData
  );
};

export const resetPassword = async (resetData) => {
  return axios.post(
    `${BASE_URL}/auth.php?action=reset-password`,
    resetData
  );
};

export const resendOtp = async (emailData) => {
  return axios.post(
    `${BASE_URL}/auth.php?action=resend-otp`,
    emailData
  );
};