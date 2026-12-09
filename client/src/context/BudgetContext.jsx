import { createContext, useContext, useEffect, useState } from "react";
import { getBudgets, createBudget, deleteBudget } from "../api/budgetApi";
import { useAuth } from "./AuthContext";

const BudgetContext = createContext();

export const BudgetProvider = ({ children }) => {
  const { user } = useAuth();
  const [budgets, setBudgets] = useState([]);

  const fetchBudgets = async () => {
    if (!localStorage.getItem("token")) {
      setBudgets([]);
      return;
    }

    try {
      const res = await getBudgets();
      setBudgets(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch budgets:", error);
      setBudgets([]);
    }
  };

  // Only fetch protected data once a user is signed in,
  // so public pages (/login, /register) load cleanly.
  useEffect(() => {
    if (user) {
      fetchBudgets();
    } else {
      setBudgets([]);
    }
  }, [user]);

  const addBudget = async (data) => {
    await createBudget(data);
    fetchBudgets();
  };

  const removeBudget = async (id) => {
    await deleteBudget(id);
    fetchBudgets();
  };

  return (
    <BudgetContext.Provider
      value={{ budgets, addBudget, removeBudget, fetchBudgets }}
    >
      {children}
    </BudgetContext.Provider>
  );
};

export const useBudget = () => useContext(BudgetContext);
