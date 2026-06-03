import React, { createContext, useState } from "react";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  return (
    <AppContext.Provider value={{ token, setToken, backendUrl }}>
      {children}
    </AppContext.Provider>
  );
};
