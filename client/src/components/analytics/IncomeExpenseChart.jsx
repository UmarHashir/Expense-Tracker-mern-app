import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#22c55e",
  "#ef4444",
];

const IncomeExpenseChart = ({
  expenses,
}) => {

  const totalIncome =
    expenses
      .filter(
        (item) =>
          item.type === "income"
      )
      .reduce(
        (acc, item) =>
          acc + Number(item.amount),
        0
      );

  const totalExpense =
    expenses
      .filter(
        (item) =>
          item.type === "expense"
      )
      .reduce(
        (acc, item) =>
          acc + Number(item.amount),
        0
      );

  const data = [
    {
      name: "Income",
      value: totalIncome,
    },
    {
      name: "Expense",
      value: totalExpense,
    },
  ];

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
          Income vs Expense
        </h2>

        <p className="text-sm text-gray-500">
          Overall financial comparison
        </p>

      </div>

      <div className="h-80">

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={5}
              label
            >

              {data.map(
                (
                  entry,
                  index
                ) => (
                  <Cell
                    key={index}
                    fill={
                      COLORS[index]
                    }
                  />
                )
              )}

            </Pie>

            <Tooltip
              formatter={(value) =>
                `Rs ${Number(
                  value
                ).toLocaleString()}`
              }
            />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
};

export default IncomeExpenseChart;