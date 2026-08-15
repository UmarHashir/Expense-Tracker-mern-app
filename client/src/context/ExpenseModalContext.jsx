import {
  createContext,
  useContext,
  useState,
} from "react";

const ExpenseModalContext =
  createContext();

export const ExpenseModalProvider = ({
  children,
}) => {

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [isEditing, setIsEditing] =
    useState(false);

  const [editExpense, setEditExpense] =
    useState(null);

  const openAddModal = () => {

    setEditExpense(null);

    setIsEditing(false);

    setIsModalOpen(true);

  };

  const openEditModal = (
    expense
  ) => {

    setEditExpense(expense);

    setIsEditing(true);

    setIsModalOpen(true);

  };

  const closeModal = () => {

    setIsModalOpen(false);

    setEditExpense(null);

    setIsEditing(false);

  };

  return (

    <ExpenseModalContext.Provider
      value={{

        isModalOpen,

        isEditing,

        editExpense,

        openAddModal,

        openEditModal,

        closeModal,

      }}
    >

      {children}

    </ExpenseModalContext.Provider>

  );

};

export const useExpenseModal = () =>
  useContext(
    ExpenseModalContext
  );