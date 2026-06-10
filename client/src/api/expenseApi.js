import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

API.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("token");

    if (token) {
      config.headers.Authorization =
        `Bearer ${token}`;
    }

    return config;
  },
  (error) =>
    Promise.reject(error)
);

API.interceptors.response.use(
  (response) => response,

  (error) => {

    if (
      error.response?.status === 401
    ) {
      toast.error(
        "Unauthorized"
      );
    }

    if (
      error.response?.status === 404
    ) {
      toast.error(
        "Resource not found"
      );
    }

    if (
      error.response?.status === 500
    ) {
      toast.error(
        "Server Error"
      );
    }

    return Promise.reject(
      error
    );
  }
);

// Get All Expenses
export const getExpenses = () => {
  return API.get("/expenses");
};

// Create Expense
export const createExpense = (data) => {
  return API.post("/expenses", data);
};

// Update Expense
export const updateExpense = (id, data) => {
  return API.put(`/expenses/${id}`, data);
};

// Delete Expense
export const deleteExpense = (id) => {
  return API.delete(`/expenses/${id}`);
};

// Monthly Summary
export const getMonthlySummary = () => {
  return API.get("/expenses/summary/monthly");
};

//Filter Expense

export const getFilteredExpenses = (
  search,
  category
) =>
  API.get(
    `/expenses?search=${search}&category=${category}`
  );

export default API;