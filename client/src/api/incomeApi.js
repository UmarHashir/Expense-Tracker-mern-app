import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getIncome = () =>
  API.get("/income");

export const createIncome = (data) =>
  API.post("/income", data);

export const updateIncome = (
  id,
  data
) =>
  API.put(
    `/income/${id}`,
    data
  );

export const deleteIncome = (
  id
) =>
  API.delete(`/income/${id}`);