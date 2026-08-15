import { motion } from "framer-motion";
import SummaryCard from "../SummaryCard";

const SummaryCards = ({
  dateRange,
  balance,
  totalIncome,
  totalExpense,
  savings,
}) => {

  const getPeriodLabel = () => {

    switch (dateRange) {

      case "last7Days":
        return "Last 7 Days";

      case "last15Days":
        return "Last 15 Days";

      case "thisMonth":
        return "This Month";

      case "lastMonth":
        return "Last Month";

      case "last3Months":
        return "Last 3 Months";

      case "last6Months":
        return "Last 6 Months";

      case "thisYear":
        return "This Year";

      case "custom":
        return "Custom Range";

      default:
        return "Selected Period";
    }
  };


  const periodLabel =
    getPeriodLabel();


  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-5
      "
    >

      {/* BALANCE */}

      <SummaryCard
        title={`${periodLabel} Balance`}
        value={`Rs ${Number(
          balance || 0
        ).toLocaleString()}`}
      />


      {/* INCOME */}

      <SummaryCard
        title={`${periodLabel} Income`}
        value={`Rs ${Number(
          totalIncome || 0
        ).toLocaleString()}`}
      />


      {/* EXPENSE */}

      <SummaryCard
        title={`${periodLabel} Expense`}
        value={`Rs ${Number(
          totalExpense || 0
        ).toLocaleString()}`}
      />


      {/* SAVINGS */}

      <SummaryCard
        title={`${periodLabel} Savings`}
        value={`Rs ${Number(
          savings || 0
        ).toLocaleString()}`}
      />

    </motion.div>
  );
};

export default SummaryCards;