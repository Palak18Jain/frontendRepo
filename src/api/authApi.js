import axios from "axios";

const BASE_URL =
  "http://localhost/AlaukikToursAndTravels/backend/routes";

export const registerUser = async (userData) => {
  return axios.post(
    `${BASE_URL}/auth.php`,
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