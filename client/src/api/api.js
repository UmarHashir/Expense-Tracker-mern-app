import axios from "axios";
import toast from "react-hot-toast";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// ------------------------------------
// REQUEST INTERCEPTOR
// ------------------------------------

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ------------------------------------
// RESPONSE INTERCEPTOR
// ------------------------------------

const isAuthEndpoint = (url = "") =>
  url.includes("/auth/login") ||
  url.includes("/auth/register") ||
  url.includes("/auth/demo") ||
  url.includes("/auth/me");

API.interceptors.response.use(
  (response) => response,

  (error) => {
    const url = error.config?.url || "";
    const hasToken = Boolean(localStorage.getItem("token"));

    // Auth pages handle their own error messages, and
    // logged-out visitors should never see auth toasts
    // (e.g. "Not authorized") from background requests.
    const silent = isAuthEndpoint(url) || !hasToken;

    if (!error.response) {
      if (!silent) {
        toast.error("Network Error", { id: "api-network" });
      }
      return Promise.reject(error);
    }

    const { status, data } = error.response;
    const message = data?.message || "Something went wrong";

    if (!silent) {
      switch (status) {
        case 400:
          toast.error(data?.message || "Bad Request", {
            id: `api-400-${message}`,
          });
          break;

        case 401:
          // A 401 with a stored token means the session
          // expired. AuthContext decides whether to clear
          // it; we only surface a single, deduped message.
          toast.error(data?.message || "Session expired", {
            id: "api-401",
          });
          break;

        case 403:
          toast.error("Access Denied", { id: "api-403" });
          break;

        case 404:
          toast.error(data?.message || "Not Found", {
            id: `api-404-${message}`,
          });
          break;

        case 500:
          toast.error("Internal Server Error", { id: "api-500" });
          break;

        default:
          toast.error(message, { id: `api-${status}-${message}` });
      }
    }

    return Promise.reject(error);
  }
);

export default API;
