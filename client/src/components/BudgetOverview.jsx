import {
  useBudget,
} from "../context/BudgetContext";

import {
  useFinance,
} from "../context/FinanceContext";

import {
  getDateRange,
} from "../utils/dateRange";


const BudgetOverview = ({
  dateRange = "thisMonth",
  customStartDate,
  customEndDate,
}) => {

  const {
    budgets = [],
  } = useBudget();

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
  // DATE CHECK
  // -------------------------

  const isInSelectedPeriod = (dateValue) => {

    if (!dateValue) {
      return false;
    }

    const date =
      new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
      return false;
    }

    return (
      date >= start &&
      date <= end
    );
  };


  // -------------------------
  // CURRENT DATE
  // -------------------------

  const now = new Date();

  const currentMonth =
    now.getMonth() + 1;

  const currentYear =
    now.getFullYear();


  // -------------------------
  // BUDGET CALCULATION
  // -------------------------

  let totalBudget = 0;


  /*
    LAST 7 DAYS
    LAST 15 DAYS

    Use proportional part
    of current month's budget.
  */

  if (
    dateRange === "last7Days" ||
    dateRange === "last15Days"
  ) {

    const currentMonthBudget =
      budgets
        .filter(
          (budget) =>
            Number(budget.month) ===
              currentMonth &&
            Number(budget.year) ===
              currentYear
        )
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );


    const daysInRange =
      dateRange === "last7Days"
        ? 7
        : 15;


    const daysInCurrentMonth =
      new Date(
        currentYear,
        currentMonth,
        0
      ).getDate();


    totalBudget =
      currentMonthBudget *
      (
        daysInRange /
        daysInCurrentMonth
      );

  }


  /*
    THIS MONTH
  */

  else if (
    dateRange === "thisMonth"
  ) {

    totalBudget =
      budgets
        .filter(
          (budget) =>
            Number(budget.month) ===
              currentMonth &&
            Number(budget.year) ===
              currentYear
        )
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );

  }


  /*
    LAST MONTH
  */

  else if (
    dateRange === "lastMonth"
  ) {

    const lastMonthDate =
      new Date(
        currentYear,
        currentMonth - 2,
        1
      );

    const lastMonth =
      lastMonthDate.getMonth() + 1;

    const lastMonthYear =
      lastMonthDate.getFullYear();


    totalBudget =
      budgets
        .filter(
          (budget) =>
            Number(budget.month) ===
              lastMonth &&
            Number(budget.year) ===
              lastMonthYear
        )
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );

  }


  /*
    LAST 3 MONTHS
  */

  else if (
    dateRange === "last3Months"
  ) {

    totalBudget =
      budgets
        .filter((budget) => {

          const budgetDate =
            new Date(
              Number(budget.year),
              Number(budget.month) - 1,
              1
            );

          return (
            budgetDate >=
              new Date(
                start.getFullYear(),
                start.getMonth(),
                1
              ) &&

            budgetDate <=
              new Date(
                end.getFullYear(),
                end.getMonth(),
                1
              )
          );

        })
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );

  }


  /*
    THIS YEAR
  */

  else if (
    dateRange === "thisYear"
  ) {

    totalBudget =
      budgets
        .filter(
          (budget) =>
            Number(budget.year) ===
            currentYear
        )
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );

  }


  /*
    CUSTOM RANGE
  */

  else if (
    dateRange === "custom"
  ) {

    totalBudget =
      budgets
        .filter((budget) => {

          const budgetDate =
            new Date(
              Number(budget.year),
              Number(budget.month) - 1,
              1
            );

          const startMonth =
            new Date(
              start.getFullYear(),
              start.getMonth(),
              1
            );

          const endMonth =
            new Date(
              end.getFullYear(),
              end.getMonth(),
              1
            );

          return (
            budgetDate >= startMonth &&
            budgetDate <= endMonth
          );

        })
        .reduce(
          (acc, item) =>
            acc +
            Number(item.amount || 0),
          0
        );

  }


  // -------------------------
  // SELECTED PERIOD SPENDING
  // -------------------------

  const totalSpent =
    expenses
      .filter((expense) =>
        isInSelectedPeriod(
          expense.expenseDate ||
          expense.createdAt
        )
      )
      .reduce(
        (acc, item) =>
          acc +
          Number(item.amount || 0),
        0
      );


  // -------------------------
  // REMAINING
  // -------------------------

  const remaining =
    totalBudget -
    totalSpent;


  // -------------------------
  // ACTUAL PERCENTAGE
  // -------------------------

  const actualPercentage =
    totalBudget > 0
      ? (
          (totalSpent /
            totalBudget) *
          100
        )
      : 0;


  const progressPercentage =
    Math.min(
      actualPercentage,
      100
    );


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
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-6
        shadow-lg
        border
        dark:border-gray-800
      "
    >

      <div
        className="
          flex
          justify-between
          items-center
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
            Budget Overview
          </h2>

          <p
            className="
              text-gray-500
              dark:text-gray-400
              text-sm
            "
          >
            {rangeLabel}
          </p>

        </div>


        <span
          className={`
            px-4
            py-2
            rounded-full
            text-sm
            font-semibold

            ${
              actualPercentage >= 100

                ? "bg-red-100 text-red-600"

                : actualPercentage >= 80

                ? "bg-yellow-100 text-yellow-600"

                : "bg-green-100 text-green-600"
            }
          `}
        >
          {actualPercentage.toFixed(0)}%
        </span>

      </div>


      <div
        className="
          grid
          grid-cols-3
          gap-4
          mt-6
        "
      >

        {/* BUDGET */}

        <div>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Budget
          </p>

          <h3
            className="
              text-xl
              font-bold
              dark:text-white
            "
          >
            Rs {totalBudget.toLocaleString()}
          </h3>

        </div>


        {/* SPENT */}

        <div>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Spent
          </p>

          <h3
            className="
              text-xl
              font-bold
              text-red-500
            "
          >
            Rs {totalSpent.toLocaleString()}
          </h3>

        </div>


        {/* REMAINING */}

        <div>

          <p
            className="
              text-sm
              text-gray-500
            "
          >
            Remaining
          </p>

          <h3
            className={`
              text-xl
              font-bold
              ${
                remaining < 0
                  ? "text-red-500"
                  : "text-green-500"
              }
            `}
          >
            Rs {remaining.toLocaleString()}
          </h3>

        </div>

      </div>


      {/* PROGRESS BAR */}

      <div
        className="
          mt-6
          h-3
          bg-gray-200
          dark:bg-gray-700
          rounded-full
          overflow-hidden
        "
      >

        <div
          style={{
            width:
              `${progressPercentage}%`,
          }}
          className={`
            h-full
            rounded-full
            transition-all
            duration-700

            ${
              actualPercentage >= 100
                ? "bg-red-500"
                : "bg-indigo-600"
            }
          `}
        />

      </div>


      {/* WARNING */}

      {actualPercentage >= 100 && (

        <p
          className="
            mt-4
            text-red-500
            font-semibold
          "
        >
          ⚠️ You have exceeded your{" "}
          {rangeLabel.toLowerCase()} budget
        </p>

      )}

    </div>

  );

};


export default BudgetOverview;