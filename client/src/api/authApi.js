import API from "./api";

export const registerUser = (data) => API.post("/auth/register", data);

export const loginUser = (data) => API.post("/auth/login", data);

// One-click demo: the backend seeds/resets a demo account
// with sample data and returns a normal auth token.
export const demoLoginUser = () => API.post("/auth/demo");

export const getCurrentUser = () => API.get("/auth/me");

export const updateProfile = (data) => API.put("/auth/profile", data);
