import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import { useState } from "react";

import { useFinance } from "../context/FinanceContext";
import { useTheme } from "../context/ThemeContext";
import {
  useExpenseModal,
} from "../context/ExpenseModalContext";

import AddExpenseModal from "../components/AddExpenseModal";

import DashboardHeader
from "../components/dashboard/DashboardHeader";

import DateRangeFilter
from "../components/dashboard/DateRangeFilter";

import SummaryCards
from "../components/dashboard/SummaryCards";

import SpendingInsight
from "../components/SpendingInsight";

import BudgetOverview
from "../components/BudgetOverview";

import ExpenseAnalytics
from "../components/ExpenseAnalytics";

import CashFlowChart
from "../components/CashFlowChart";

import {
  getDashboardStats,
} from "../utils/dashboardStats";


const Dashboard = () => {

  

  // -----------------------------
  // SIDEBAR
  // -----------------------------

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);


  // -----------------------------
  // DATE RANGE
  // -----------------------------

  const [
    dateRange,
    setDateRange,
  ] = useState("thisMonth");

  const [
  customStartDate,
  setCustomStartDate,
] = useState("");

const [
  customEndDate,
  setCustomEndDate,
] = useState("");


  // -----------------------------
  // EXPENSE MODAL
  // -----------------------------

  const {
    isModalOpen,
    closeModal,
  } = useExpenseModal();


  // -----------------------------
  // FINANCE DATA
  // -----------------------------

  const {
    expenses,
    income,
  } = useFinance();


  // -----------------------------
  // THEME
  // -----------------------------

  const {
    darkMode,
    toggleDarkMode,
  } = useTheme();


  // -----------------------------
  // DASHBOARD STATS
  // -----------------------------

  const {
    totalIncome,
    totalExpense,
    balance,
    savings,
  } = getDashboardStats(
    expenses,
    income,
    dateRange,
    customStartDate,
    customEndDate
  );


  return (

    <div
      className="
        flex
        h-screen
        overflow-hidden

        bg-gray-100
        dark:bg-gray-950

        transition-colors
        duration-300
      "
    >

      {/* ==========================
          SIDEBAR
      =========================== */}

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />


      {/* ==========================
          MAIN CONTENT
      =========================== */}

      <div
        className="
          flex-1
          md:ml-64
          overflow-y-auto
        "
      >

        {/* ==========================
            NAVBAR
        =========================== */}

        <Navbar
          setSidebarOpen={setSidebarOpen}
          darkMode={darkMode}
          toggleDarkMode={
            toggleDarkMode
          }
        />


        {/* ==========================
            DASHBOARD CONTENT
        =========================== */}

        <main
          className="
            pt-24
            px-4
            sm:px-6
            lg:px-8
            pb-8

            space-y-6
          "
        >

          {/* ==========================
              1. DASHBOARD HEADER
          =========================== */}

          <DashboardHeader />


          {/* ==========================
              2. DATE RANGE FILTER
          =========================== */}

         <DateRangeFilter
  dateRange={dateRange}
  setDateRange={setDateRange}

  customStartDate={
    customStartDate
  }

  setCustomStartDate={
    setCustomStartDate
  }

  customEndDate={
    customEndDate
  }

  setCustomEndDate={
    setCustomEndDate
  }
/>


          {/* ==========================
              3. SPENDING INSIGHT
          =========================== */}

          <SpendingInsight
  dateRange={dateRange}
  customStartDate={customStartDate}
  customEndDate={customEndDate}
/>


          {/* ==========================
              4. SUMMARY CARDS
          =========================== */}

          <SummaryCards
  dateRange={dateRange}
  customStartDate={customStartDate}
  customEndDate={customEndDate}
  totalIncome={totalIncome}
  totalExpense={totalExpense}
  balance={balance}
  savings={savings}
/>


          {/* ==========================
              5. BUDGET OVERVIEW
          =========================== */}

         <BudgetOverview
  dateRange={dateRange}
  customStartDate={customStartDate}
  customEndDate={customEndDate}
/>


          {/* ==========================
              6. EXPENSE ANALYTICS
          =========================== */}

          <ExpenseAnalytics
  dateRange={dateRange}
  customStartDate={customStartDate}
  customEndDate={customEndDate}
/>


          {/* ==========================
              7. CASH FLOW
          =========================== */}

          <CashFlowChart
  dateRange={dateRange}
  customStartDate={customStartDate}
  customEndDate={customEndDate}
  income={totalIncome}
  expenses={totalExpense}
/>

        </main>


        {/* ==========================
            ADD EXPENSE MODAL
        =========================== */}

        <AddExpenseModal
          isOpen={isModalOpen}
          onClose={closeModal}
        />

      </div>

    </div>

  );

};


export default Dashboard;