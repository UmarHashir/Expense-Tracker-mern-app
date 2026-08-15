import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
  saveMoney,
} from "../api/goalApi";

const GoalContext = createContext();

export const GoalProvider = ({ children }) => {
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);

  // -------------------------
  // FETCH GOALS
  // -------------------------

  const fetchGoals = async () => {
    try {
      setLoading(true);

      const res = await getGoals();

      setGoals(res.data.data || []);
    } catch (error) {
      console.error("Failed to fetch goals:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  // -------------------------
  // ADD GOAL
  // -------------------------

  const addGoal = async (data) => {
    const res = await createGoal(data);

    const newGoal =
      res.data.data || res.data.goal;

    if (newGoal) {
      setGoals((prev) => [
        ...prev,
        newGoal,
      ]);
    } else {
      await fetchGoals();
    }
  };

  // -------------------------
  // EDIT GOAL
  // -------------------------

  const editGoal = async (id, data) => {
    const res = await updateGoal(
      id,
      data
    );

    const updatedGoal =
      res.data.data || res.data.goal;

    if (updatedGoal) {
      setGoals((prev) =>
        prev.map((goal) =>
          goal._id === id
            ? updatedGoal
            : goal
        )
      );
    } else {
      await fetchGoals();
    }
  };

  // -------------------------
  // DELETE GOAL
  // -------------------------

  const removeGoal = async (id) => {
    await deleteGoal(id);

    setGoals((prev) =>
      prev.filter(
        (goal) =>
          goal._id !== id
      )
    );
  };

  // -------------------------
  // ADD SAVINGS
  // -------------------------

  const addSavings = async (
    id,
    amount
  ) => {
    const res = await saveMoney(
      id,
      amount
    );

    const updatedGoal =
      res.data.data || res.data.goal;

    if (updatedGoal) {
      setGoals((prev) =>
        prev.map((goal) =>
          goal._id === id
            ? updatedGoal
            : goal
        )
      );
    } else {
      await fetchGoals();
    }
  };

  return (
    <GoalContext.Provider
      value={{
        goals,
        loading,
        fetchGoals,
        addGoal,
        editGoal,
        removeGoal,
        addSavings,
      }}
    >
      {children}
    </GoalContext.Provider>
  );
};

export const useGoal = () =>
  useContext(GoalContext);