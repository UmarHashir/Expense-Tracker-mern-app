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
  const newTheme = !darkMode;

  setDarkMode(newTheme);

  if (newTheme) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  }
};

    const fetchExpenses =
        async () => {
            try {
                const res =
                    await getExpenses();

                setExpenses(
                    res.data.data
                );
            } catch (error) {
                console.log(error);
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
      console.log(error);
    }
  };

    useEffect(() => {
        fetchExpenses();
    }, []);

    return (
        <ExpenseContext.Provider
            value={{
                expenses,
                loading,
                fetchExpenses,

                editExpense,
                setEditExpense,

                isEditing,
                setIsEditing,
                deleteExpenseHandler,
                darkMode,
                toggleDarkMode,
                isModalOpen,
                setIsModalOpen,
            }}
        >
            {children}
        </ExpenseContext.Provider>
    );
};

export const useExpense = () =>
    useContext(ExpenseContext);