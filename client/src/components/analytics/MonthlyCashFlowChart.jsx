import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
 YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const MonthlyCashFlowChart = ({
  expenses,
}) => {

  const monthlyData = [];

  expenses.forEach((expense) => {

    const month =
      new Date(
        expense.expenseDate ||
        expense.createdAt
      ).toLocaleString(
        "en-US",
        {
          month: "short",
        }
      );

    let existing =
      monthlyData.find(
        (item) =>
          item.month === month
      );

    if (!existing) {

      existing = {
        month,
        income: 0,
        expense: 0,
      };

      monthlyData.push(existing);

    }

    if (
      expense.type ===
      "income"
    ) {

      existing.income +=
        Number(expense.amount);

    } else {

      existing.expense +=
        Number(expense.amount);

    }

  });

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

      <div className="mb-6">

        <h2 className="text-xl font-bold dark:text-white">
          Monthly Cash Flow
        </h2>

        <p className="text-sm text-gray-500">
          Income vs Expense every month
        </p>

      </div>

      <div className="h-80">

        <ResponsiveContainer>

          <BarChart
            data={monthlyData}
          >

            <CartesianGrid
              strokeDasharray="3 3"
            />

            <XAxis
              dataKey="month"
            />

            <YAxis />

            <Tooltip
              formatter={(value) =>
                `Rs ${Number(
                  value
                ).toLocaleString()}`
              }
            />

            <Legend />

            <Bar
              dataKey="income"
              fill="#22c55e"
              radius={[
                8,
                8,
                0,
                0,
              ]}
            />

            <Bar
              dataKey="expense"
              fill="#ef4444"
              radius={[
                8,
                8,
                0,
                0,
              ]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

};

export default MonthlyCashFlowChart;