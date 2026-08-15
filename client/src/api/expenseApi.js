import API from "./api";

export const getExpenses = () => API.get("/expenses");

export const createExpense = (data) =>
  API.post("/expenses", data);

export const updateExpense = (id, data) =>
  API.put(`/expenses/${id}`, data);

export const deleteExpense = (id) =>
  API.delete(`/expenses/${id}`);

export const getMonthlySummary = () =>
  API.get("/expenses/summary/monthly");

export const getFilteredExpenses = (
  search = "",
  category = ""
) =>
  API.get(
    `/expenses?search=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
  );