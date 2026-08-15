import { useExpense } from "../context/ExpenseContext";
import { useExpenseModal } from "../context/ExpenseModalContext";

import {
  FaArrowDown,
  FaArrowUp,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  deleteExpense,
} from "../api/expenseApi";

import toast from "react-hot-toast";

import {
  useFinance,
} from "../context/FinanceContext";

const ExpenseList = ({ expenses = [] }) => {

const {
  refetchExpenses,
} = useFinance();

  const {
    openEditModal,
  } = useExpenseModal();


  if (expenses.length === 0) {
    return (
      <div
        className="
          bg-white
          dark:bg-gray-900
          rounded-3xl
          shadow-lg
          border
          border-dashed
          border-gray-300
          dark:border-gray-700
          py-16
          px-6
          text-center
        "
      >
        <h2
          className="
            text-2xl
            font-bold
            text-gray-800
            dark:text-white
          "
        >
          No Transactions Found
        </h2>

        <p
          className="
            text-gray-500
            dark:text-gray-400
            mt-3
          "
        >
          Start by adding your first income or expense.
        </p>
      </div>
    );
  }


  return (
    <div
      className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        border
        border-gray-200
        dark:border-gray-800
        shadow-md
        overflow-hidden
      "
    >

      <div className="overflow-x-auto">

        <table className="w-full min-w-[800px]">

          <thead
            className="
              bg-gray-100
              dark:bg-gray-800
              text-gray-700
              dark:text-gray-200
            "
          >
            <tr>

              <th className="p-4 text-left">
                Title
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-left">
                Amount
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>
          </thead>


          <tbody>

            {expenses.map((expense) => (

              <tr
                key={expense._id}
                className="
                  border-b
                  border-gray-200
                  dark:border-gray-800
                  hover:bg-gray-50
                  dark:hover:bg-gray-800/50
                  transition
                "
              >

                {/* TITLE */}

                <td
                  className="
                    p-4
                    font-semibold
                    text-gray-800
                    dark:text-white
                  "
                >
                  {expense.title}
                </td>


                {/* CATEGORY */}

                <td className="p-4">

                  <span
                    className="
                      inline-flex
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      font-medium
                      bg-gray-100
                      dark:bg-gray-800
                      text-gray-700
                      dark:text-gray-300
                    "
                  >
                    {expense.category}
                  </span>

                </td>


                {/* AMOUNT */}

                <td className="p-4">

                  <p
                    className={`
                      text-lg
                      font-bold
                      ${
                        expense.type === "income"
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }
                    `}
                  >

                    {expense.type === "income"
                      ? "+"
                      : "-"}{" "}

                    Rs{" "}
                    {Number(
                      expense.amount || 0
                    ).toLocaleString()}

                  </p>


                  <span
                    className={`
                      inline-flex
                      items-center
                      gap-1
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-semibold
                      mt-2

                      ${
                        expense.type === "income"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }
                    `}
                  >

                    {expense.type === "income"
                      ? <FaArrowDown />
                      : <FaArrowUp />
                    }

                    {expense.type === "income"
                      ? "Income"
                      : "Expense"}

                  </span>

                </td>


                {/* DATE */}

                <td
                  className="
                    p-4
                    text-gray-600
                    dark:text-gray-300
                    whitespace-nowrap
                  "
                >
                  {new Date(
                    expense.expenseDate
                  ).toLocaleDateString()}
                </td>


                {/* ACTIONS */}

                <td className="p-4">

                  <div className="flex gap-2">

                    {/* EDIT */}

                    <button
                      type="button"
                      onClick={() => {
                        console.log(
                          "EDIT CLICKED:",
                          expense
                        );

                        openEditModal(expense);
                      }}
                      className="
                        inline-flex
                        items-center
                        gap-2
                        bg-indigo-500
                        hover:bg-indigo-600
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        font-medium
                        transition
                      "
                    >
                      <FaEdit />
                      Edit
                    </button>


                    {/* DELETE */}

                    <button
  onClick={async () => {

    try {

      await deleteExpense(
        expense._id
      );

      await refetchExpenses();

      toast.success(
        "Expense Deleted Successfully"
      );

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to delete expense"
      );

    }

  }}
  className="
    bg-red-500
    hover:bg-red-600
    text-white
    px-4
    py-2
    rounded-xl
    transition
  "
>
  Delete
</button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ExpenseList;