import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((config) => {

  const token =
    localStorage.getItem("token");

  if (token) {
    config.headers.Authorization =
      `Bearer ${token}`;
  }

  return config;
});

export const getGoals = () =>
  API.get("/goals");

export const createGoal = (data) =>
  API.post("/goals", data);

export const updateGoal = (id, data) =>
  API.put(`/goals/${id}`, data);

export const deleteGoal = (id) =>
  API.delete(`/goals/${id}`);

export const saveMoney = (id, amount) =>
  API.put(`/goals/${id}/save`, {
    amount,
  });

