import Modal from "react-modal";
import ExpenseForm from "./ExpenseForm";
import { motion } from "framer-motion";
Modal.setAppElement("#root");
import { useExpense } from "../context/ExpenseContext";
const AddExpenseModal = ({
  isOpen,
  onClose,
}) => {
    const {editExpense} = useExpense();
    if (!isOpen) return null;
  return (
    <motion.div
  initial={{
    opacity: 0,
    scale: 0.9,
  }}
  animate={{
    opacity: 1,
    scale: 1,
  }}
  transition={{
    duration: 0.2,
  }}
>
  {/* Modal Content */}
  <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="
      bg-white
      max-w-xl
      mx-auto
      mt-20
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
      z-50
      "
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold">
          Add Expense
        </h2>

        <button
          onClick={onClose}
          className="
          text-gray-500
          text-xl
          "
        >
          ✕
        </button>
      </div>

      <ExpenseForm onClose={onClose} 
      key={editExpense?._id || "new"}
      />
    </Modal>
</motion.div>
  );
};

export default AddExpenseModal;