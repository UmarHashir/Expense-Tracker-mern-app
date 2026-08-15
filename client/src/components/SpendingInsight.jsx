import {
  useFinance,
} from "../context/FinanceContext";

import {
  getDateRange,
} from "../utils/dateRange";


const SpendingInsight = ({
  dateRange = "thisMonth",
  customStartDate,
  customEndDate,
}) => {

  const {
    expenses = [],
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
  // FILTER EXPENSES
  // -------------------------

  const filteredExpenses =
    expenses.filter((expense) => {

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
        return false;
      }

      return (
        date >= start &&
        date <= end
      );

    });


  // -------------------------
  // CATEGORY TOTALS
  // -------------------------

  const category =
    filteredExpenses.reduce(
      (acc, item) => {

        const categoryName =
          item.category ||
          "Other";

        acc[categoryName] =
          (acc[categoryName] || 0) +
          Number(
            item.amount || 0
          );

        return acc;

      },
      {}
    );


  // -------------------------
  // HIGHEST CATEGORY
  // -------------------------

  const highest =
    Object.keys(category)
      .sort(
        (a, b) =>
          category[b] -
          category[a]
      )[0];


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
  // UI
  // -------------------------

  return (

    <div
      className="
        bg-gradient-to-r
        from-indigo-600
        to-purple-600
        rounded-3xl
        p-6
        text-white
        shadow-xl
      "
    >

      <div
        className="
          flex
          justify-between
          items-start
          gap-4
        "
      >

        <div>

          <h2
            className="
              text-xl
              font-bold
            "
          >
            💡 Spending Insight
          </h2>


          <p
            className="
              mt-3
              text-lg
            "
          >
            Your highest spending category is:
          </p>


          <h3
            className="
              text-3xl
              font-bold
              mt-2
            "
          >
            {highest || "No Data"}
          </h3>

        </div>


        <span
          className="
            bg-white/20
            px-3
            py-1
            rounded-full
            text-sm
            font-medium
            whitespace-nowrap
          "
        >
          {rangeLabel}
        </span>

      </div>


      {
        highest && (

          <p
            className="
              mt-3
              text-white/80
            "
          >
            Rs{" "}
            {category[highest].toLocaleString()}
            {" "}
            spent on {highest}.
          </p>

        )
      }


    </div>

  );

};


export default SpendingInsight;