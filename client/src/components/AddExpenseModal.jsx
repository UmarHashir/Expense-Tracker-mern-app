import Modal from "react-modal";
import ExpenseForm from "./ExpenseForm";
import { useExpenseModal } from "../context/ExpenseModalContext";

Modal.setAppElement("#root");

const AddExpenseModal = ({
  isOpen,
  onClose,
}) => {

  const {
    editExpense,
  } = useExpenseModal();

  if (!isOpen) {
    return null;
  }

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      shouldCloseOnOverlayClick={true}
      shouldCloseOnEsc={true}
      className="
        bg-white
        dark:bg-gray-800
        w-full
        max-w-xl
        mx-auto
        my-6
        max-h-[90vh]
        overflow-y-auto
        rounded-xl
        shadow-xl
        p-6
        outline-none
      "
      overlayClassName="
        fixed
        inset-0
        bg-black/50
        flex
        justify-center
        items-start
        overflow-y-auto
        p-4
        z-50
      "
    >

      <div
        className="
          flex
          justify-between
          items-center
          mb-5
        "
      >

        <h2
          className="
            text-2xl
            font-bold
            text-gray-900
            dark:text-white
          "
        >
          {editExpense
            ? "Edit Expense"
            : "Add Expense"}
        </h2>

        <button
          type="button"
          onClick={onClose}
          className="
            text-gray-500
            hover:text-gray-900
            dark:text-gray-400
            dark:hover:text-white
            text-xl
            transition
          "
        >
          ✕
        </button>

      </div>

      <ExpenseForm
        onClose={onClose}
        key={
          editExpense?._id ||
          "new-expense"
        }
      />

    </Modal>
  );
};

export default AddExpenseModal;