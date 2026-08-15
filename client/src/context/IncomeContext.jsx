import {
  createContext,
  useContext,
  useState,
} from "react";

const IncomeContext = createContext();

export const IncomeProvider = ({ children }) => {
  const [editIncome, setEditIncome] =
    useState(null);

  const [isEditing, setIsEditing] =
    useState(false);

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const openAddIncome = () => {
    setEditIncome(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const openEditIncome = (income) => {
    setEditIncome(income);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const closeIncomeModal = () => {
    setEditIncome(null);
    setIsEditing(false);
    setIsModalOpen(false);
  };

  return (
    <IncomeContext.Provider
      value={{
        editIncome,
        setEditIncome,

        isEditing,
        setIsEditing,

        isModalOpen,
        setIsModalOpen,

        openAddIncome,
        openEditIncome,
        closeIncomeModal,
      }}
    >
      {children}
    </IncomeContext.Provider>
  );
};

export const useIncomeModal = () =>
  useContext(IncomeContext);