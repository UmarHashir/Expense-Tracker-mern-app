import { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import BudgetModal from "../components/BudgetModal";
import BudgetCard from "../components/BudgetCard";

import { useBudget } from "../context/BudgetContext";
import { useExpense } from "../context/ExpenseContext";
import { useTheme } from "../context/ThemeContext";

const Budget = () => {

  const {
    budgets = [],
    addBudget,
    removeBudget,
  } = useBudget();

  const {
    expenses = [],
  } = useExpense();

  const {
    darkMode,
    toggleDarkMode,
  } = useTheme();

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  const [
    isModalOpen,
    setIsModalOpen,
  ] = useState(false);


  // -------------------------
  // Calculate spent amount
  // -------------------------

const getSpent = (
  category,
  month,
  year
) => {

  return expenses
    .filter((expense) => {

      if (
        expense.category !== category
      ) {
        return false;
      }

      const expenseDate =
        new Date(
          expense.expenseDate ||
          expense.createdAt
        );

      if (
        Number.isNaN(
          expenseDate.getTime()
        )
      ) {
        return false;
      }

      return (
        expenseDate.getMonth() + 1 ===
          Number(month) &&
        expenseDate.getFullYear() ===
          Number(year)
      );

    })
    .reduce(
      (total, expense) =>
        total +
        Number(expense.amount || 0),
      0
    );

};

  // -------------------------
  // Add Budget
  // -------------------------

  const handleAddBudget = async (data) => {

    try {

      await addBudget(data);

      setIsModalOpen(false);

    } catch (error) {

      console.error(
        "Failed to add budget:",
        error
      );

    }

  };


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


      {/* Main Content */}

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


        <main
          className="
            pt-24
            px-4
            sm:px-6
            lg:px-8
            pb-8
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
              mb-8
            "
          >

            <div>

              <h1
                className="
                  text-3xl
                  sm:text-4xl
                  font-bold
                  text-gray-900
                  dark:text-white
                "
              >
                Budget Planner
              </h1>

              <p
                className="
                  mt-2
                  text-sm
                  sm:text-base
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Set spending limits and keep
                track of your monthly budget.
              </p>

            </div>


            <button
              type="button"
              onClick={() =>
                setIsModalOpen(true)
              }
              className="
                w-full
                sm:w-auto
                inline-flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-xl
                bg-black
                dark:bg-white
                text-white
                dark:text-black
                font-semibold
                hover:opacity-90
                transition
                shadow-sm
              "
            >
              <span className="text-lg">
                +
              </span>

              Add Budget

            </button>

          </div>


          {/* Budget Cards */}

          {budgets.length === 0 ? (

            <div
              className="
                bg-white
                dark:bg-gray-900
                rounded-3xl
                border
                border-dashed
                border-gray-300
                dark:border-gray-700
                p-10
                sm:p-16
                text-center
                shadow-sm
              "
            >

              <div
                className="
                  w-16
                  h-16
                  mx-auto
                  rounded-2xl
                  bg-indigo-100
                  dark:bg-indigo-900/30
                  flex
                  items-center
                  justify-center
                  text-3xl
                "
              >
                💰
              </div>


              <h2
                className="
                  mt-5
                  text-xl
                  sm:text-2xl
                  font-bold
                  text-gray-900
                  dark:text-white
                "
              >
                No Budgets Yet
              </h2>


              <p
                className="
                  mt-2
                  max-w-md
                  mx-auto
                  text-sm
                  sm:text-base
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Create your first budget to
                start tracking your spending.
              </p>


              <button
                type="button"
                onClick={() =>
                  setIsModalOpen(true)
                }
                className="
                  mt-6
                  px-5
                  py-3
                  rounded-xl
                  bg-indigo-600
                  hover:bg-indigo-700
                  text-white
                  font-semibold
                  transition
                "
              >
                Create Your First Budget
              </button>

            </div>

          ) : (

            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-3
                gap-5
                lg:gap-6
              "
            >

              {budgets.map((budget) => (

                <BudgetCard
                  key={budget._id}
                  budget={budget}
                  spent={
  getSpent(
    budget.category,
    budget.month,
    budget.year
  )
}
                  onDelete={
                    removeBudget
                  }
                />

              ))}

            </div>

          )}

        </main>

      </div>


      {/* Budget Modal */}

      <BudgetModal
        isOpen={isModalOpen}
        onClose={() =>
          setIsModalOpen(false)
        }
        onSubmit={
          handleAddBudget
        }
      />

    </div>

  );

};

export default Budget;