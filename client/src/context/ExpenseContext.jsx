import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";

import {
    getExpenses,
    deleteExpense
} from "../api/expenseApi";
import { useAuth } from "./AuthContext";


const ExpenseContext =
    createContext();

export const ExpenseProvider = ({
    children,
}) => {
    const [expenses, setExpenses] =
        useState([]);

    const [loading, setLoading] =
        useState(true);


    const [editExpense, setEditExpense] =
        useState(null);

    const [isEditing, setIsEditing] =
        useState(false);

        const [darkMode, setDarkMode] = useState(() => {
  return localStorage.getItem("theme") === "dark";
});

useEffect(() => {
  if (darkMode) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
}, [darkMode]);

        const [isModalOpen, setIsModalOpen] = useState(false);
const toggleDarkMode = () => {
  setDarkMode((prev) => !prev);
};

   const fetchExpenses = async () => {
  try {
    setLoading(true);

    const res = await getExpenses();

    setExpenses(res.data.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

        const deleteExpenseHandler =
async (id) => {

    try {

        await deleteExpense(id);

        await fetchExpenses();

    } catch (error) {

        console.error(error);

    }

};

    const { user } = useAuth();

    // Refetch whenever auth state changes (login/logout),
    // and never fetch protected data for logged-out visitors.
    useEffect(() => {

    if (user) {

        fetchExpenses();

    } else {

        setExpenses([]);
        setLoading(false);

    }

}, [user]);

    return (
  <ExpenseContext.Provider
    value={{
      expenses,
      setEditExpense,
      editExpense,
      isEditing,
      setIsEditing,
      isModalOpen,
      setIsModalOpen,
      deleteExpenseHandler,
    }}
  >
    {children}
  </ExpenseContext.Provider>
);
};

export const useExpense = () =>
    useContext(ExpenseContext);