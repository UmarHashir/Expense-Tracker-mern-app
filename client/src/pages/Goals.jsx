import { useState } from "react";
import toast from "react-hot-toast";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import GoalCard from "../components/GoalCard";

import { useGoal } from "../context/GoalContext";

import GoalModal from "../components/GoalModal";
import AddSavingsModal from "../components/AddSavingsModal";

const Goals = () => {
  const {
    goals = [],
    addGoal,
    editGoal,
    removeGoal,
    addSavings,
    loading,
  } = useGoal();

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  const [
    goalModal,
    setGoalModal,
  ] = useState(false);

  const [
    savingModal,
    setSavingModal,
  ] = useState(false);

  const [
    selectedGoal,
    setSelectedGoal,
  ] = useState(null);

  // -------------------------
  // STATISTICS
  // -------------------------

  const completedGoals =
    goals.filter(
      (goal) =>
        Number(goal.savedAmount || 0) >=
        Number(goal.targetAmount || 0)
    );

  const progressGoals =
    goals.filter(
      (goal) =>
        Number(goal.savedAmount || 0) <
        Number(goal.targetAmount || 0)
    );

  const totalSaved =
    goals.reduce(
      (acc, goal) =>
        acc +
        Number(goal.savedAmount || 0),
      0
    );

  // -------------------------
  // CREATE GOAL
  // -------------------------

  const handleCreateGoal = () => {
    setSelectedGoal(null);
    setGoalModal(true);
  };

  // -------------------------
  // EDIT GOAL
  // -------------------------

  const handleEditGoal = (goal) => {
    setSelectedGoal(goal);
    setGoalModal(true);
  };

  // -------------------------
  // DELETE GOAL
  // -------------------------

  const handleDeleteGoal = async (id) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this goal?"
      );

    if (!confirmed) return;

    try {
      await removeGoal(id);

      toast.success(
        "Goal Deleted Successfully"
      );
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to delete goal"
      );
    }
  };

  // -------------------------
  // ADD SAVINGS
  // -------------------------

  const handleAddSavings = (goal) => {
    setSelectedGoal(goal);
    setSavingModal(true);
  };

  // -------------------------
  // GOAL SUBMIT
  // -------------------------

  const handleGoalSubmit = async (
    data
  ) => {
    try {
      if (selectedGoal) {
        await editGoal(
          selectedGoal._id,
          data
        );

        toast.success(
          "Goal Updated Successfully"
        );
      } else {
        await addGoal(data);

        toast.success(
          "Goal Created Successfully"
        );
      }

      setGoalModal(false);
      setSelectedGoal(null);
    } catch (error) {
      console.error(error);

      toast.error(
        "Something went wrong"
      );
    }
  };

  // -------------------------
  // SAVINGS SUBMIT
  // -------------------------

  const handleSavingsSubmit = async (
    amount
  ) => {
    try {
      await addSavings(
        selectedGoal._id,
        amount
      );

      toast.success(
        "Savings Added Successfully"
      );

      setSavingModal(false);
      setSelectedGoal(null);
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to add savings"
      );
    }
  };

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
      {/* SIDEBAR */}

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
        {/* NAVBAR */}

        <Navbar
          setSidebarOpen={setSidebarOpen}
        />

        <main
          className="
            pt-24
            px-4
            sm:px-6
            lg:px-8
            pb-8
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
              gap-4
              mb-8
            "
          >
            <div>
              <h1
                className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-gray-900
                  dark:text-white
                "
              >
                Financial Goals
              </h1>

              <p
                className="
                  mt-1
                  text-sm
                  sm:text-base
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Track your savings and achieve
                your financial goals.
              </p>
            </div>

            <button
              onClick={handleCreateGoal}
              className="
                w-full
                sm:w-auto
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                px-5
                py-3
                rounded-xl
                font-semibold
                transition
                shadow-sm
              "
            >
              + New Goal
            </button>
          </div>

          {/* EMPTY STATE */}

          {!loading &&
            goals.length === 0 && (
              <div
                className="
                  bg-white
                  dark:bg-gray-900
                  rounded-3xl
                  border
                  border-gray-200
                  dark:border-gray-800
                  shadow-sm
                  p-8
                  sm:p-16
                  text-center
                "
              >
                <div className="text-5xl mb-5">
                  🎯
                </div>

                <h2
                  className="
                    text-xl
                    sm:text-2xl
                    font-bold
                    text-gray-900
                    dark:text-white
                  "
                >
                  No Goals Yet
                </h2>

                <p
                  className="
                    mt-2
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  Create your first financial
                  goal and start saving.
                </p>

                <button
                  onClick={
                    handleCreateGoal
                  }
                  className="
                    mt-6
                    bg-indigo-600
                    hover:bg-indigo-700
                    text-white
                    px-6
                    py-3
                    rounded-xl
                    font-semibold
                    transition
                  "
                >
                  Create Goal
                </button>
              </div>
            )}

          {/* STATISTICS */}

          {goals.length > 0 && (
            <>
              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  xl:grid-cols-4
                  gap-4
                  sm:gap-5
                  mb-8
                "
              >
                {/* TOTAL */}

                <div
                  className="
                    bg-white
                    dark:bg-gray-900
                    rounded-2xl
                    p-5
                    sm:p-6
                    border
                    border-gray-200
                    dark:border-gray-800
                    shadow-sm
                  "
                >
                  <p
                    className="
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    Total Goals
                  </p>

                  <h2
                    className="
                      text-3xl
                      sm:text-4xl
                      font-bold
                      text-gray-900
                      dark:text-white
                      mt-2
                    "
                  >
                    {goals.length}
                  </h2>
                </div>

                {/* COMPLETED */}

                <div
                  className="
                    bg-white
                    dark:bg-gray-900
                    rounded-2xl
                    p-5
                    sm:p-6
                    border
                    border-gray-200
                    dark:border-gray-800
                    shadow-sm
                  "
                >
                  <p
                    className="
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    Completed
                  </p>

                  <h2
                    className="
                      text-3xl
                      sm:text-4xl
                      font-bold
                      text-green-600
                      mt-2
                    "
                  >
                    {
                      completedGoals.length
                    }
                  </h2>
                </div>

                {/* IN PROGRESS */}

                <div
                  className="
                    bg-white
                    dark:bg-gray-900
                    rounded-2xl
                    p-5
                    sm:p-6
                    border
                    border-gray-200
                    dark:border-gray-800
                    shadow-sm
                  "
                >
                  <p
                    className="
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    In Progress
                  </p>

                  <h2
                    className="
                      text-3xl
                      sm:text-4xl
                      font-bold
                      text-indigo-600
                      mt-2
                    "
                  >
                    {
                      progressGoals.length
                    }
                  </h2>
                </div>

                {/* SAVED */}

                <div
                  className="
                    bg-white
                    dark:bg-gray-900
                    rounded-2xl
                    p-5
                    sm:p-6
                    border
                    border-gray-200
                    dark:border-gray-800
                    shadow-sm
                  "
                >
                  <p
                    className="
                      text-sm
                      text-gray-500
                      dark:text-gray-400
                    "
                  >
                    Total Saved
                  </p>

                  <h2
                    className="
                      text-2xl
                      sm:text-3xl
                      font-bold
                      text-orange-500
                      mt-2
                    "
                  >
                    Rs{" "}
                    {totalSaved.toLocaleString()}
                  </h2>
                </div>
              </div>

              {/* GOALS */}

              <div
                className="
                  grid
                  grid-cols-1
                  lg:grid-cols-2
                  2xl:grid-cols-3
                  gap-5
                  sm:gap-6
                "
              >
                {goals.map(
                  (goal) => (
                    <GoalCard
                      key={goal._id}
                      goal={goal}
                      onDelete={
                        handleDeleteGoal
                      }
                      onAddMoney={
                        handleAddSavings
                      }
                      onEdit={
                        handleEditGoal
                      }
                    />
                  )
                )}
              </div>
            </>
          )}
        </main>
      </div>

      {/* GOAL MODAL */}

      <GoalModal
        isOpen={goalModal}
        onClose={() => {
          setGoalModal(false);
          setSelectedGoal(null);
        }}
        editGoal={selectedGoal}
        onSubmit={
          handleGoalSubmit
        }
      />

      {/* SAVINGS MODAL */}

      <AddSavingsModal
        isOpen={savingModal}
        onClose={() => {
          setSavingModal(false);
          setSelectedGoal(null);
        }}
        goal={selectedGoal}
        onSave={
          handleSavingsSubmit
        }
      />
    </div>
  );
};

export default Goals;