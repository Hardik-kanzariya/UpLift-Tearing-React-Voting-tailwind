import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:9002/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Automatically attach token (if exists)
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    console.log("🔹 Sending Token:", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
