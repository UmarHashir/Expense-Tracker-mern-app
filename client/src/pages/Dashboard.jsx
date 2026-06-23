import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import SummaryCard from "../components/SummaryCard";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useExpense } from "../context/ExpenseContext";
import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseList from "../components/ExpenseList";
import AddExpenseModal from "../components/AddExpenseModal";
import MonthlySummary from "../components/MonthlySummary";
import StatsCard from "../components/StatsCard";

const Dashboard = () => {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [darkMode, setDarkMode] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const { setIsEditing,setEditExpense,expenses } = useExpense();

    const totalExpensesCount = expenses.length;

    const totalAmount = expenses.reduce(
        (acc, curr) => acc + Number(curr.amount),
        0
    );

    const highestExpense = expenses.length
        ? Math.max(...expenses.map((e) => Number(e.amount)))
        : 0;

    // most used category
    const categoryCount = expenses.reduce((acc, curr) => {
        acc[curr.category] = (acc[curr.category] || 0) + 1;
        return acc;
    }, {});

    const mostUsedCategory = Object.keys(categoryCount).reduce(
        (a, b) =>
            categoryCount[a] > categoryCount[b] ? a : b,
        "N/A"
    );

    const filteredExpenses = expenses.filter(
        (expense) =>
            expense.title
                .toLowerCase()
                .includes(search.toLowerCase()) &&
            (category === "" || expense.category === category)
    );

    const totalExpense = expenses.reduce(
        (acc, curr) => acc + curr.amount,
        0
    );

    // DARK MODE TOGGLE
    const toggleDarkMode = () => {
        const newTheme = !darkMode;

        setDarkMode(newTheme);

        if (newTheme) {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    };

    // LOAD THEME
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {
            setDarkMode(true);
            document.documentElement.classList.add("dark");
        }
    }, []);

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

            {/* Sidebar */}
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {/* MAIN */}
            <div
  className="
  flex-1
  md:ml-64
  overflow-y-auto
"
>

                {/* Navbar */}
                <Navbar
                    setSidebarOpen={setSidebarOpen}
                    darkMode={darkMode}
                    toggleDarkMode={toggleDarkMode}
                />

                <div
  className="
  pt-24
  px-6
  pb-6
  space-y-6
"
>

                    {/* SUMMARY CARDS */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid md:grid-cols-4 gap-5"
                    >
                        <SummaryCard
                            title="Total Transactions"
                            value={expenses.length}
                        />

                        <SummaryCard
                            title="Total Spending"
                            value={`Rs ${totalAmount}`}
                        />

                        <SummaryCard
                            title="Highest Expense"
                            value={`Rs ${highestExpense}`}
                        />

                        <SummaryCard
                            title="Top Category"
                            value={mostUsedCategory}
                        />
                    </motion.div>


                    {/* FILTER + BUTTON ROW */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                        <ExpenseFilters
                            search={search}
                            setSearch={setSearch}
                            category={category}
                            setCategory={setCategory}
                        />

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="
                bg-black
                dark:bg-white
                dark:text-black
                text-white
                px-5
                py-3
                rounded-lg
                hover:scale-105
                transition
                w-full
                md:w-auto
              "
                        >
                            + Add Expense
                        </button>

                    </div>

                    {/* CONTENT GRID */}
                    <div className="grid lg:grid-cols-3 gap-6">

                        {/* LIST */}
                        <div className="lg:col-span-2">
                            <ExpenseList
  expenses={filteredExpenses}
  setIsModalOpen={setIsModalOpen}
/>
                        </div>

                        {/* SUMMARY */}
                        <MonthlySummary expenses={expenses}/>

                    </div>

                </div>

                {/* MODAL */}
                <AddExpenseModal
  isOpen={isModalOpen}
  onClose={() => {
    setIsModalOpen(false);
    setIsEditing(false);
    setEditExpense(null);
  }}
/>

            </div>
        </div>
    );
};

export default Dashboard;