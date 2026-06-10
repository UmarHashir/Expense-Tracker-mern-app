import {
  useEffect,
  useState,
} from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import {
  getMonthlySummary,
} from "../api/expenseApi";

const MonthlySummary = ({ expenses = [] }) => {

  const monthlyTotal = expenses.reduce(
    (acc, curr) => acc + Number(curr.amount),
    0
  );

  const highest = expenses.length
    ? Math.max(...expenses.map(e => Number(e.amount)))
    : 0;

  const count = expenses.length;

  const currentMonth =
  new Date().toLocaleString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

  const monthlyData = expenses.reduce(
  (acc, expense) => {
    const month =
      new Date(
        expense.createdAt
      ).toLocaleString(
        "en-US",
        {
          month: "short",
        }
      );

    const existing =
      acc.find(
        (item) =>
          item.month === month
      );

    if (existing) {
      existing.amount +=
        Number(expense.amount);
    } else {
      acc.push({
        month,
        amount: Number(
          expense.amount
        ),
      });
    }

    return acc;
  },
  []
);
const CustomTooltip = ({
  active,
  payload,
  label,
}) => {
  if (
    active &&
    payload &&
    payload.length
  ) {
    return (
      <div
        className="
        bg-white
        dark:bg-gray-900
        border
        border-gray-200
        dark:border-gray-700
        rounded-xl
        shadow-xl
        p-3
        "
      >
        <p className="font-semibold dark:text-white">
          {label}
        </p>

        <p className="text-indigo-500">
          Rs {payload[0].value}
        </p>
      </div>
    );
  }

  return null;
};

  return (
   <div className="
  bg-white
  dark:bg-gray-900
  p-6
  rounded-3xl
  shadow-xl
  border
  border-gray-200
  dark:border-gray-800
  space-y-6
  transition-all
">
           <h2
  className="
  text-xl
  font-bold
  mb-4
  text-gray-800
  dark:text-white
"
>
  {currentMonth} Summary
</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

  {/* Total Spent */}
  <div
    className="
    bg-gray-50
    dark:bg-gray-800
    rounded-2xl
    p-5
    border
    border-gray-200
    dark:border-gray-700
    hover:shadow-xl
hover:-translate-y-1
transition-all
duration-300
    "
  >
    <p className="
      text-sm
      text-gray-500
      dark:text-gray-400
      mb-2
    ">
      Total Spent
    </p>

    <h3 className="
      text-2xl
      font-bold
      text-indigo-600
      dark:text-indigo-400
    ">
      Rs {monthlyTotal}
    </h3>
  </div>

  {/* Transactions */}
  <div
    className="
    bg-gray-50
    dark:bg-gray-800
    rounded-2xl
    p-5
    border
    border-gray-200
    dark:border-gray-700
    hover:shadow-xl
hover:-translate-y-1
transition-all
duration-300
    "
  >
    <p className="
      text-sm
      text-gray-500
      dark:text-gray-400
      mb-2
    ">
      Transactions
    </p>

    <h3 className="
      text-2xl
      font-bold
      text-green-600
      dark:text-green-400
    ">
      {count}
    </h3>
  </div>

  {/* Highest Expense */}
  <div
    className="
    bg-gray-50
    dark:bg-gray-800
    rounded-2xl
    p-5
    border
    border-gray-200
    dark:border-gray-700
    hover:shadow-xl
hover:-translate-y-1
transition-all
duration-300
    "
  >
    <p className="
      text-sm
      text-gray-500
      dark:text-gray-400
      mb-2
    ">
      Highest Expense
    </p>

    <h3 className="
      text-2xl
      font-bold
      text-red-600
      dark:text-red-400
    ">
      Rs {highest}
    </h3>
  </div>

</div>
<div className="flex justify-between items-center mb-4">

  <div>
    <h3 className="text-lg font-bold dark:text-white">
      Expense Trend
    </h3>

    <p className="text-sm text-gray-500">
      Monthly spending overview
    </p>
  </div>

  <span
    className="
    bg-green-100
text-green-600
dark:bg-green-900/30
dark:text-green-400
    px-3
    py-1
    rounded-full
    text-xs
    font-semibold
    "
  >
    Live Analytics
  </span>

</div>
      <div
  className="
  mt-6
  rounded-3xl
  border
  border-gray-200
  dark:border-gray-700
  bg-gradient-to-br
  from-white
  to-gray-50
  dark:from-gray-900
  dark:to-gray-800
  p-5
  shadow-lg
  h-[300px]
  "
>
  <ResponsiveContainer
    width="100%"
    height="100%"
  >
    
    <AreaChart
  data={monthlyData}
  margin={{
    top: 10,
    right: 10,
    left: 0,
    bottom: 0,
  }}
>
  <defs>
    <linearGradient
      id="expenseGradient"
      x1="0"
      y1="0"
      x2="0"
      y2="1"
    >
      <stop
        offset="5%"
        stopColor="#6366f1"
        stopOpacity={0.4}
      />
      <stop
        offset="95%"
        stopColor="#6366f1"
        stopOpacity={0}
      />
    </linearGradient>
  </defs>

  <CartesianGrid
  strokeDasharray="3 3"
  stroke="#e5e7eb"
  opacity={0.8}
/>

  <XAxis
  dataKey="month"
  tickLine={false}
  axisLine={false}
  padding={{
    left: 15,
    right: 15,
  }}
/>

<YAxis
  tickLine={false}
  axisLine={false}
  width={50}
/>

  <Tooltip
  content={CustomTooltip}
/>

  <Area
  type="monotone"
  dataKey="amount"
  stroke="#6366f1"
  strokeWidth={5}
  fill="url(#expenseGradient)"
  dot={{
    r: 4,
  }}
  activeDot={{
    r: 8,
  }}
/>
</AreaChart>
  </ResponsiveContainer>
</div>
    </div>
  );
};

export default MonthlySummary;