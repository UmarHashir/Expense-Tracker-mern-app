import { useState,useEffect } from "react";
import { useExpense } from "../context/ExpenseContext";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import ExpenseFilters from "../components/ExpenseFilters";
import ExpenseList from "../components/ExpenseList";
import AddExpenseModal from "../components/AddExpenseModal";
const Expenses = () => {
  const {  setEditExpense,
  isEditing,
  setIsEditing,
  isModalOpen,
  setIsModalOpen,editExpense,darkMode,toggleDarkMode,expenses } = useExpense();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);
 // const [isModalOpen, setIsModalOpen] = useState(false);
  const filteredExpenses = expenses.filter(
    (expense) =>
      expense.title
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (category === "" ||
        expense.category === category)
  );

//   const toggleDarkMode = () => {
//   const newTheme = !darkMode;

//   setDarkMode(newTheme);

//   if (newTheme) {
//     document.documentElement.classList.add("dark");
//     localStorage.setItem("theme", "dark");
//   } else {
//     document.documentElement.classList.remove("dark");
//     localStorage.setItem("theme", "light");
//   }
// };

//     useEffect(() => {
//   const saved = localStorage.getItem("theme");

//   if (saved === "dark") {
//     setDarkMode(true);
//     document.documentElement.classList.add("dark");
//   }
// }, []);

  return (
    <div
  className="
  flex
  h-screen
  overflow-hidden
  bg-gray-100
  dark:bg-gray-950
"
>
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div
  className="
  flex-1
  md:ml-64
  overflow-y-auto
"
>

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
"
>

          <h1
            className="
            text-3xl
            font-bold
            mb-6
            text-gray-800
            dark:text-white
          "
          >
            Expenses
          </h1>

          <ExpenseFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
          />

          <div className="mt-6">
            <ExpenseList
              expenses={filteredExpenses}
              setIsModalOpen={setIsModalOpen}
            />
          </div>
          <AddExpenseModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
/>

        </div>
      </div>
    </div>
  );
};

export default Expenses;