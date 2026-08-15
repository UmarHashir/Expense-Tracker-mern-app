import {
  createContext,
  useContext,
} from "react";

import useExpenses from "../hooks/useExpenses";
import useIncome from "../hooks/useIncome";

const FinanceContext =
  createContext();

export const FinanceProvider = ({
  children,
}) => {

  const {
    data: expenses = [],
    isLoading: expenseLoading,
    refetch: refetchExpenses,
  } = useExpenses();

  const {
    data: income = [],
    isLoading: incomeLoading,
    refetch: refetchIncome,
  } = useIncome();

  const loading =
    expenseLoading ||
    incomeLoading;

  return (
    <FinanceContext.Provider
      value={{
        expenses,
        income,
        loading,

        refetchExpenses,
        refetchIncome,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () =>
  useContext(FinanceContext);