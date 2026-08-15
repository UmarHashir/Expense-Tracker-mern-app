import MonthlySummary from "../MonthlySummary";
import IncomeExpenseChart from "../analytics/IncomeExpenseChart";
import ExpenseCategoryChart from "../analytics/ExpenseCategoryChart";
import MonthlyCashFlowChart from "../analytics/MonthlyCashFlowChart";
import RecentTransactions from "../analytics/RecentTransactions";

const AnalyticsSection = ({
  expenses,
}) => {
  return (
    <div className="space-y-6">

      {/* <MonthlySummary
        expenses={expenses}
      />

      <IncomeExpenseChart
        expenses={expenses}
      />

      <ExpenseCategoryChart
        expenses={expenses}
      /> */}

      <MonthlyCashFlowChart
        expenses={expenses}
      />

      <RecentTransactions
        expenses={expenses}
      />

    </div>
  );
};

export default AnalyticsSection;