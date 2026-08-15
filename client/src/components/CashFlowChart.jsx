import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";


const CashFlowChart = ({
  income = 0,
  expenses = 0,
  dateRange = "thisMonth",
}) => {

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


  // -------------------------
  // CHART DATA
  // -------------------------

  const data = [

    {
      name: "Income",
      amount: Number(income || 0),
    },

    {
      name: "Expense",
      amount: Number(expenses || 0),
    },

  ];


  return (

    <div
      className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-6
        shadow-xl
        border
        border-gray-200
        dark:border-gray-800
      "
    >

      {/* HEADER */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-2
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
            Income vs Expense
          </h2>

          <p
            className="
              text-sm
              text-gray-500
              dark:text-gray-400
              mt-1
            "
          >
            Financial flow for {rangeLabel.toLowerCase()}
          </p>

        </div>


        {/* RANGE */}

        <span
          className="
            w-fit
            px-3
            py-1
            rounded-full
            bg-indigo-100
            dark:bg-indigo-500/10
            text-indigo-600
            dark:text-indigo-400
            text-sm
            font-semibold
          "
        >
          {rangeLabel}
        </span>

      </div>


      {/* CHART */}

      <div
        className="
          h-72
        "
      >

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart
            data={data}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              opacity={0.2}
            />


            <XAxis
              dataKey="name"
            />


            <YAxis />


            <Tooltip
              formatter={(value) =>
                `Rs ${Number(
                  value
                ).toLocaleString()}`
              }
            />


            <Area
              type="monotone"
              dataKey="amount"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.3}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>

  );

};


export default CashFlowChart;