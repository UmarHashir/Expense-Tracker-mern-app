import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#06B6D4",
  "#EC4899",
  "#84CC16",
];

const ExpenseCategoryChart = ({
  expenses,
}) => {

  const categoryData = Object.values(

    expenses
      .filter(
        (expense) =>
          expense.type === "expense"
      )
      .reduce((acc, curr) => {

        if (!acc[curr.category]) {

          acc[curr.category] = {
            name: curr.category,
            value: 0,
          };

        }

        acc[curr.category].value +=
          Number(curr.amount);

        return acc;

      }, {})

  );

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
          Expense Categories
        </h2>

        <p className="text-sm text-gray-500">
          Spending distribution by category
        </p>

      </div>

      <div className="h-80">

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={110}
              paddingAngle={4}
              label
            >

              {categoryData.map(
                (entry, index) => (

                  <Cell
                    key={index}
                    fill={
                      COLORS[
                        index %
                        COLORS.length
                      ]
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

export default ExpenseCategoryChart;