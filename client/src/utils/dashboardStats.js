import {
  getDateRange,
} from "./dateRange";


export const getDashboardStats = (
  expenses = [],
  income = [],
  dateRange = "thisMonth",
  customStartDate = "",
  customEndDate = ""
) => {

  const now = new Date();


  // -------------------------
  // DATE RANGE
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
  // DATE FILTER
  // -------------------------

  const isInSelectedPeriod = (
    dateValue
  ) => {

    if (
      !dateValue ||
      !start ||
      !end
    ) {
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
  // EXPENSES
  // -------------------------

  const expenseTransactions =
    expenses.filter(
      (expense) =>
        isInSelectedPeriod(
          expense.expenseDate ||
          expense.createdAt
        )
    );


  // -------------------------
  // INCOME
  // -------------------------

  const incomeTransactions =
    income.filter(
      (item) =>
        isInSelectedPeriod(
          item.incomeDate ||
          item.createdAt
        )
    );


  // -------------------------
  // TOTAL INCOME
  // -------------------------

  const totalIncome =
    incomeTransactions.reduce(
      (acc, item) =>
        acc +
        Number(
          item.amount || 0
        ),
      0
    );


  // -------------------------
  // TOTAL EXPENSE
  // -------------------------

  const totalExpense =
    expenseTransactions.reduce(
      (acc, item) =>
        acc +
        Number(
          item.amount || 0
        ),
      0
    );


  // -------------------------
  // HIGHEST EXPENSE
  // -------------------------

  const highestExpense =
    expenseTransactions.length
      ? Math.max(
          ...expenseTransactions.map(
            (item) =>
              Number(
                item.amount || 0
              )
          )
        )
      : 0;


  // -------------------------
  // BALANCE
  // -------------------------

  const balance =
    totalIncome -
    totalExpense;


  // -------------------------
  // SAVINGS
  // -------------------------

  const savings =
    balance > 0
      ? balance
      : 0;


  // -------------------------
  // SAVINGS PERCENTAGE
  // -------------------------

  const savingsPercentage =
    totalIncome > 0
      ? (
          (savings /
            totalIncome) *
          100
        ).toFixed(1)
      : 0;


  // -------------------------
  // TOP CATEGORY
  // -------------------------

  const categoryCount =
    expenseTransactions.reduce(
      (acc, item) => {

        const category =
          item.category ||
          "Other";


        acc[category] =
          (acc[category] || 0) +
          1;


        return acc;

      },
      {}
    );


  const topCategory =
    Object.keys(
      categoryCount
    ).length

      ? Object.keys(
          categoryCount
        ).reduce(
          (a, b) =>
            categoryCount[a] >
            categoryCount[b]
              ? a
              : b
        )

      : "N/A";


  // -------------------------
  // PERIOD NAME
  // -------------------------

  const currentMonthName =
    now.toLocaleString(
      "en-US",
      {
        month: "long",
        year: "numeric",
      }
    );


  // -------------------------
  // RETURN
  // -------------------------

  return {

    expenseTransactions,

    incomeTransactions,

    currentTransactions: [
      ...incomeTransactions,
      ...expenseTransactions,
    ],

    totalIncome,

    totalExpense,

    highestExpense,

    balance,

    savings,

    savingsPercentage,

    topCategory,

    currentMonthName,

  };

};