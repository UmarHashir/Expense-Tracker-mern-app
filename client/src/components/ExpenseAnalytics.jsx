import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

import {
  useFinance,
} from "../context/FinanceContext";

import {
  getDateRange,
} from "../utils/dateRange";


const ExpenseAnalytics = ({
  dateRange = "thisMonth",
  customStartDate,
  customEndDate,
}) => {

  const {
    expenses = [],
    income = [],
  } = useFinance();


  // -------------------------
  // SELECTED DATE RANGE
  // -------------------------

  const {
    start,
    end,
  } = getDateRange(
    dateRange,
    customStartDate,
    customEndDate
  );


  // -------------------------
  // DATE CHECK
  // -------------------------

  const isInRange = (dateValue) => {

    if (!dateValue) {
      return false;
    }

    const date =
      new Date(dateValue);

    if (
      Number.isNaN(
        date.getTime()
      )
    ) {
      return false;
    }

    return (
      date >= start &&
      date <= end
    );
  };


  // -------------------------
  // FILTER EXPENSES
  // -------------------------

  const filteredExpenses =
    expenses.filter((expense) =>
      isInRange(
        expense.expenseDate ||
        expense.createdAt
      )
    );


  // -------------------------
  // FILTER INCOME
  // -------------------------

  const filteredIncome =
    income.filter((item) =>
      isInRange(
        item.incomeDate ||
        item.createdAt
      )
    );


  // -------------------------
  // CATEGORY ANALYSIS
  // -------------------------

  const categoryData =
    filteredExpenses.reduce(
      (acc, expense) => {

        const category =
          expense.category ||
          "Other";

        if (!acc[category]) {
          acc[category] = 0;
        }

        acc[category] +=
          Number(
            expense.amount || 0
          );

        return acc;

      },
      {}
    );


  const pieData =
    Object.keys(categoryData)
      .map((category) => ({
        name: category,
        value:
          categoryData[category],
      }));


  // -------------------------
  // MONTHLY INCOME + EXPENSE
  // -------------------------

  const monthlyMap = {};


  // -------------------------
  // EXPENSES
  // -------------------------

  filteredExpenses.forEach(
    (expense) => {

      const date =
        new Date(
          expense.expenseDate ||
          expense.createdAt
        );

      if (
        Number.isNaN(
          date.getTime()
        )
      ) {
        return;
      }


      const key =
        `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`;


      const month =
        date.toLocaleString(
          "en-US",
          {
            month: "short",
            year: "numeric",
          }
        );


      if (!monthlyMap[key]) {

        monthlyMap[key] = {
          key,
          month,
          income: 0,
          expense: 0,
          timestamp:
            new Date(
              date.getFullYear(),
              date.getMonth(),
              1
            ).getTime(),
        };

      }


      monthlyMap[key].expense +=
        Number(
          expense.amount || 0
        );

    }
  );


  // -------------------------
  // INCOME
  // -------------------------

  filteredIncome.forEach(
    (item) => {

      const date =
        new Date(
          item.incomeDate ||
          item.createdAt
        );

      if (
        Number.isNaN(
          date.getTime()
        )
      ) {
        return;
      }


      const key =
        `${date.getFullYear()}-${String(
          date.getMonth() + 1
        ).padStart(2, "0")}`;


      const month =
        date.toLocaleString(
          "en-US",
          {
            month: "short",
            year: "numeric",
          }
        );


      if (!monthlyMap[key]) {

        monthlyMap[key] = {
          key,
          month,
          income: 0,
          expense: 0,
          timestamp:
            new Date(
              date.getFullYear(),
              date.getMonth(),
              1
            ).getTime(),
        };

      }


      monthlyMap[key].income +=
        Number(
          item.amount || 0
        );

    }
  );


  // -------------------------
  // SORT MONTHS
  // -------------------------

  const monthlyData =
    Object.values(monthlyMap)
      .sort(
        (a, b) =>
          a.timestamp -
          b.timestamp
      );


  // -------------------------
  // COLORS
  // -------------------------

  const colors = [
    "#6366f1",
    "#22c55e",
    "#f97316",
    "#ef4444",
    "#a855f7",
  ];


  // -------------------------
  // RANGE LABEL
  // -------------------------

  const rangeLabels = {

    last7Days:
      "Last 7 Days",

    last15Days:
      "Last 15 Days",

    thisMonth:
      "This Month",

    lastMonth:
      "Last Month",

    last3Months:
      "Last 3 Months",

    thisYear:
      "This Year",

    custom:
      "Custom Range",

  };


  const rangeLabel =
    rangeLabels[dateRange] ||
    "Selected Period";


  return (

    <div
      className="
        grid
        lg:grid-cols-2
        gap-6
      "
    >

      {/* -------------------------
          CATEGORY CHART
      ------------------------- */}

      <div
        className="
          bg-white
          dark:bg-gray-900
          rounded-3xl
          p-6
          shadow-lg
          border
          border-gray-200
          dark:border-gray-800
        "
      >

        <div className="mb-5">

          <h2
            className="
              text-xl
              font-bold
              text-gray-900
              dark:text-white
            "
          >
            Expense Categories
          </h2>

          <p
            className="
              text-sm
              text-gray-500
              dark:text-gray-400
              mt-1
            "
          >
            Spending breakdown for {rangeLabel.toLowerCase()}
          </p>

        </div>


        <div className="h-72">

          {pieData.length > 0 ? (

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <PieChart>

                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                >

                  {pieData.map(
                    (_, index) => (

                      <Cell
                        key={index}
                        fill={
                          colors[
                            index %
                            colors.length
                          ]
                        }
                      />

                    )
                  )}

                </Pie>


                <Tooltip />


                <Legend />

              </PieChart>

            </ResponsiveContainer>

          ) : (

            <div
              className="
                h-full
                flex
                items-center
                justify-center
                text-gray-500
                dark:text-gray-400
              "
            >
              No expense data for this period.
            </div>

          )}

        </div>

      </div>


      {/* -------------------------
          INCOME VS SPENDING
      ------------------------- */}

      <div
        className="
          bg-white
          dark:bg-gray-900
          rounded-3xl
          p-6
          shadow-lg
          border
          border-gray-200
          dark:border-gray-800
        "
      >

        <div
          className="
            flex
            justify-between
            items-center
            mb-5
          "
        >

          <div>

            <h2
              className="
                text-xl
                font-bold
                text-gray-900
                dark:text-white
              "
            >
              Income vs Spending
            </h2>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-gray-400
                mt-1
              "
            >
              Compare your income and expenses
            </p>

          </div>

        </div>


        <div className="h-72">

          {monthlyData.length > 0 ? (

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <BarChart
                data={monthlyData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  opacity={0.2}
                />


                <XAxis
                  dataKey="month"
                />


                <YAxis />


                <Tooltip />


                <Legend />


                <Bar
                  dataKey="income"
                  name="Income"
                  fill="#22c55e"
                  radius={[
                    10,
                    10,
                    0,
                    0,
                  ]}
                />


                <Bar
                  dataKey="expense"
                  name="Spending"
                  fill="#ef4444"
                  radius={[
                    10,
                    10,
                    0,
                    0,
                  ]}
                />

              </BarChart>

            </ResponsiveContainer>

          ) : (

            <div
              className="
                h-full
                flex
                items-center
                justify-center
                text-gray-500
                dark:text-gray-400
              "
            >
              No financial data for this period.
            </div>

          )}

        </div>

      </div>

    </div>

  );

};


export default ExpenseAnalytics;