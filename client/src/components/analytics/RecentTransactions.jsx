import {
  FaArrowDown,
  FaArrowUp,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const RecentTransactions = ({
  expenses,
}) => {

  const recentTransactions =
    [...expenses]
      .sort(
        (a, b) =>
          new Date(
            b.expenseDate ||
            b.createdAt
          ) -
          new Date(
            a.expenseDate ||
            a.createdAt
          )
      )
      .slice(0, 5);

  return (

    <div
      className="
      bg-white
      dark:bg-gray-900
      rounded-3xl
      shadow-xl
      border
      border-gray-200
      dark:border-gray-800
      p-6
      "
    >

      <div
        className="
        flex
        justify-between
        items-center
        mb-6
        "
      >

        <div>

          <h2
            className="
            text-xl
            font-bold
            dark:text-white
            "
          >
            Recent Transactions
          </h2>

          <p className="text-sm text-gray-500">
            Latest activity
          </p>

        </div>

        <Link
          to="/expenses"
          className="
          text-indigo-600
          font-semibold
          hover:underline
          "
        >
          View All
        </Link>

      </div>

      <div className="space-y-4">

        {recentTransactions.map(
          (expense) => (

            <div
              key={expense._id}
              className="
              flex
              justify-between
              items-center
              border-b
              border-gray-200
              dark:border-gray-800
              pb-3
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className={`
                  w-11
                  h-11
                  rounded-full
                  flex
                  items-center
                  justify-center
                  ${
                    expense.type === "income"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                  }
                  `}
                >

                  {
                    expense.type === "income"
                    ? <FaArrowDown/>
                    : <FaArrowUp/>
                  }

                </div>

                <div>

                  <h3 className="font-semibold dark:text-white">
                    {expense.title}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {expense.category}
                  </p>

                </div>

              </div>

              <div className="text-right">

                <h3
                  className={`
                  font-bold
                  ${
                    expense.type === "income"
                    ? "text-green-600"
                    : "text-red-600"
                  }
                  `}
                >

                  {
                    expense.type === "income"
                    ? "+"
                    : "-"
                  }

                  Rs {Number(
                    expense.amount
                  ).toLocaleString()}

                </h3>

                <p className="text-xs text-gray-400">

                  {
                    new Date(
                      expense.expenseDate ||
                      expense.createdAt
                    ).toLocaleDateString()
                  }

                </p>

              </div>

            </div>

          )
        )}

      </div>

    </div>

  );

};

export default RecentTransactions;