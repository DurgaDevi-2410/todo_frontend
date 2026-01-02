import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import axios from "axios";

const AuthContext = createContext();
export default AuthContext;

// ✅ Backend API URL (from Vercel env)
const API_URL = import.meta.env.VITE_API_URL;

export const AuthProvider = ({ children }) => {

  // 🔹 Get user from stored token
  const getInitialUser = () => {
    const token = localStorage.getItem("access");
    if (!token) return null;
    try {
      return jwtDecode(token);
    } catch (e) {
      console.error("Invalid token", e);
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      return null;
    }
  };

  const [user, setUser] = useState(getInitialUser);
  const [authTokens, setAuthTokens] = useState(() => {
    const access = localStorage.getItem("access");
    const refresh = localStorage.getItem("refresh");
    return access ? { access, refresh } : null;
  });
  const [loading, setLoading] = useState(true);

  // 🔹 LOGIN
  const loginUser = async (e) => {
    e.preventDefault();
    try {
      const username = e.target.username.value;
      const password = e.target.password.value;

      const response = await axios.post(
        `${API_URL}/api/token/`,
        { username, password }
      );

      if (response.status === 200) {
        setAuthTokens(response.data);
        setUser(jwtDecode(response.data.access));
        localStorage.setItem("access", response.data.access);
        localStorage.setItem("refresh", response.data.refresh);
        return true;
      }
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      alert(
        error.response?.data?.detail || "Invalid username or password"
      );
      return false;
    }
  };

  // 🔹 REGISTER
  const registerUser = async (e) => {
    e.preventDefault();
    try {
      const username = e.target.username.value;
      const password = e.target.password.value;
      const email = e.target.email.value;

      await axios.post(`${API_URL}/api/register/`, {
        username,
        password,
        email,
      });

      alert("Registration successful! Please login.");
      return true;
    } catch (error) {
      console.error("Registration Error:", error.response?.data || error.message);
      let msg = "Registration failed!";
      const errors = error.response?.data;
      if (errors) {
        if (errors.username) msg = errors.username[0];
        else if (errors.email) msg = errors.email[0];
        else if (errors.detail) msg = errors.detail;
      }
      alert(msg);
      return false;
    }
  };

  // 🔹 LOGOUT
  const logoutUser = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
  };

  // 🔹 Load user on refresh
  useEffect(() => {
    if (authTokens) {
      setUser(jwtDecode(authTokens.access));
    }
    setLoading(false);
  }, [authTokens]);

  const contextData = {
    user,
    authTokens,
    loginUser,
    registerUser,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={contextData}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
