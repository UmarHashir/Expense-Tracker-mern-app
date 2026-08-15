import { useState } from "react";

import { useFinance } from "../context/FinanceContext";
import { useExpenseModal } from "../context/ExpenseModalContext";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseList from "../components/ExpenseList";
import AddExpenseModal from "../components/AddExpenseModal";

import { useTheme } from "../context/ThemeContext";

const Expenses = () => {
  const {
  expenses = [],
} = useFinance();

  const {
    isModalOpen,
    openAddModal,
    closeModal,
  } = useExpenseModal();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    darkMode,
    toggleDarkMode,
  } = useTheme();

  const filteredExpenses = expenses.filter((expense) => {
    const title =
      expense.title?.toLowerCase() || "";

    const searchMatch =
      title.includes(search.toLowerCase());

    const categoryMatch =
      category === "" ||
      expense.category === category;

    return (
      searchMatch &&
      categoryMatch
    );
  });

  return (
    <div
      className="
        flex
        h-screen
        overflow-hidden
        bg-gray-100
        dark:bg-gray-950
        transition-colors
        duration-300
      "
    >
      {/* Sidebar */}
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main */}
      <div
        className="
          flex-1
          md:ml-64
          overflow-y-auto
        "
      >
        {/* Navbar */}
        <Navbar
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <div
          className="
            pt-24
            px-4
            sm:px-6
            pb-6
          "
        >
          {/* Header */}
          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
              mb-6
            "
          >
            <div>
              <h1
                className="
                  text-3xl
                  font-bold
                  text-gray-800
                  dark:text-white
                "
              >
                Expenses
              </h1>

              <p
                className="
                  mt-1
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Manage and track your expenses
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="
                bg-black
                dark:bg-white
                text-white
                dark:text-black
                px-5
                py-3
                rounded-xl
                font-semibold
                transition
                hover:opacity-90
                w-full
                sm:w-auto
              "
            >
              + Add Expense
            </button>
          </div>

          {/* Filters */}
          <ExpenseFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
          />

          {/* Expense List */}
          <div className="mt-6">
            <ExpenseList
              expenses={filteredExpenses}
            />
          </div>
        </div>

        {/* Modal */}
        <AddExpenseModal
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      </div>
    </div>
  );
};

export default Expenses;