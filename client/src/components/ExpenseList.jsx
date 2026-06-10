import {
  useExpense,
} from "../context/ExpenseContext";

import ExpenseItem from "./ExpenseItem";

const ExpenseList = ({
  expenses,
  setIsModalOpen,
}) => {
  const {
    setEditExpense,
    setIsEditing,
    deleteExpenseHandler,
  } = useExpense();

  if (expenses.length === 0) {
    return (
      <div className="
      bg-white
      dark:bg-gray-900
      p-10
      rounded-xl
      shadow
      text-center
      dark:text-white
      ">
        No expenses found
      </div>
    );
  }

  return (
    <div
      className="
      bg-white
      dark:bg-gray-900
      rounded-xl
      shadow
      overflow-x-auto
      "
    >
      <table className="w-full">
      <thead
  className="
  bg-gray-100
  dark:bg-gray-800
  dark:text-white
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
      dark:border-gray-700
      "
    >
      <td
        className="
        p-4
        dark:text-white
        "
      >
        {expense.title}
      </td>

      <td
        className="
        p-4
        dark:text-gray-300
        "
      >
        {expense.category}
      </td>

      <td
        className="
        p-4
        dark:text-gray-300
        "
      >
        Rs {expense.amount}
      </td>

      <td
        className="
        p-4
        dark:text-gray-300
        "
      >
        {new Date(
          expense.createdAt
        ).toLocaleDateString()}
      </td>

      <td className="p-4">
        <button
         onClick={() => {
  setEditExpense(expense);
  setIsEditing(true);

  // IMPORTANT: modal open karo
  setIsModalOpen(true);
}}
          className="
          bg-blue-500
          text-white
          px-3
          py-1
          rounded
          mr-2
          "
        >
          Edit
        </button>

        <button
          onClick={() =>
            deleteExpenseHandler(
              expense._id
            )
          }
          className="
          bg-red-500
          text-white
          px-3
          py-1
          rounded
          "
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
</table>
</div>
  );
};

export default ExpenseList;