import { useState } from "react";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";

import IncomeList from "../components/IncomeList";
import AddIncomeModal from "../components/AddIncomeModal";

import {
  useIncomeModal,
} from "../context/IncomeContext";

import { useTheme } from "../context/ThemeContext";

const Income = () => {

  const {
    isModalOpen,
    openAddIncome,
    closeIncomeModal,
  } = useIncomeModal();

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  const {
    darkMode,
    toggleDarkMode,
  } = useTheme();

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

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div
        className="
          flex-1
          md:ml-64
          overflow-y-auto
          md:ml-64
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
            px-4
            sm:px-6
            pb-6
          "
        >

          {/* Header */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              sm:items-center
              sm:justify-between
              gap-4
              mb-6
            "
          >

            <div>

              <h1
                className="
                  text-3xl
                  font-bold
                  text-gray-800
                  dark:text-white
                "
              >
                Income
              </h1>

              <p
                className="
                  mt-1
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Manage and track your income
              </p>

            </div>

            <button
              type="button"
              onClick={openAddIncome}
              className="
                bg-black
                dark:bg-white
                text-white
                dark:text-black
                px-5
                py-3
                rounded-xl
                font-semibold
                hover:opacity-90
                transition
                w-full
                sm:w-auto
              "
            >
              + Add Income
            </button>

          </div>


          {/* Income List */}

          <IncomeList />

        </div>

      </div>


      {/* Modal */}

      <AddIncomeModal
        isOpen={isModalOpen}
        onClose={closeIncomeModal}
      />

    </div>
  );
};

export default Income;