import API from "./api";

export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const getCurrentUser = () =>
  API.get("/auth/me");

export const updateProfile = (data) => {
  return API.put(
    "/auth/profile",
    data
  );
};