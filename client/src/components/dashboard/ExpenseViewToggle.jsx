const ExpenseViewToggle = ({
  expenseView,
  setExpenseView,
}) => {
  return (
    <div
      className="
      flex
      justify-between
      items-center
      mb-5
      "
    >
      <h2
        className="
        text-2xl
        font-bold
        dark:text-white
        "
      >
        {expenseView === "monthly"
          ? "Monthly Expense Overview"
          : "Yearly Expense Overview"}
      </h2>

      <div
        className="
        flex
        bg-gray-200
        dark:bg-gray-800
        rounded-xl
        p-1
        "
      >
        <button
          onClick={() =>
            setExpenseView("monthly")
          }
          className={`
          px-4
          py-2
          rounded-lg
          transition
          ${
            expenseView === "monthly"
              ? "bg-black text-white dark:bg-white dark:text-black"
              : "dark:text-white"
          }
          `}
        >
          Monthly
        </button>

        <button
          onClick={() =>
            setExpenseView("yearly")
          }
          className={`
          px-4
          py-2
          rounded-lg
          transition
          ${
            expenseView === "yearly"
              ? "bg-black text-white dark:bg-white dark:text-black"
              : "dark:text-white"
          }
          `}
        >
          Yearly
        </button>
      </div>
    </div>
  );
};

export default ExpenseViewToggle;