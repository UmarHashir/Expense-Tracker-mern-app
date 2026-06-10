import { useState, useEffect } from "react";
import { createExpense, updateExpense } from "../api/expenseApi";
import { useExpense } from "../context/ExpenseContext";
import toast from "react-hot-toast";
import ErrorMessage from "./ErrorMessage";
const ExpenseForm = ({
    onClose,
}) => {
    const {
        fetchExpenses,
        editExpense,
        isEditing,
        setIsEditing,
        setEditExpense,
        isModalOpen,
    } = useExpense();

    const [error, setError] =
  useState("");

    const [formData, setFormData] = useState({
        title: "",
        amount: "",
        category: "Food",
        description: "",
    });
    useEffect(() => {
        if (editExpense) {
            
            setFormData({
                title: editExpense.title || "",
                amount: editExpense.amount || "",
                category: editExpense.category || "Food",
                description: editExpense.description || "",
            });
        }
    }, [editExpense]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (isEditing) {
      await updateExpense(
        editExpense._id,
        formData
      );

      toast.success(
        "Expense Updated Successfully"
      );

      setIsEditing(false);
      setEditExpense(null);
      onClose?.();
    } else {
      await createExpense(
        formData
      );

      setError("");

      toast.success(
        "Expense Added Successfully"
      );
    }

    setFormData({
      title: "",
      amount: "",
      category: "Food",
      description: "",
    });

    await fetchExpenses();

    // Modal close
    onClose?.();

  } catch (error) {
  const errorMessage =
    error.response?.data?.message ||
    "Something went wrong";

  setError(errorMessage);

  toast.error(
    errorMessage
  );
}
};

    return (
        <form
  onSubmit={handleSubmit}
  className="
  bg-white
  dark:bg-gray-800
  p-6
  rounded-xl
  shadow
  space-y-4
  transition-colors
  duration-300
  "
>
            <ErrorMessage
  message={error}
/>
            <input
  type="text"
  name="title"
  placeholder="Expense Title"
  value={formData.title}
  onChange={handleChange}
  required
  className="
  w-full
  border border-gray-300
  dark:border-gray-600
  rounded-lg
  p-3
  bg-white
  dark:bg-gray-700
  dark:text-white
  outline-none
  "
/>

            <input
            className="
w-full
border border-gray-300
dark:border-gray-600
rounded-lg
p-3
bg-white
dark:bg-gray-700
dark:text-white
outline-none
"
                type="number"
                name="amount"
                placeholder="Enter Amount"
                value={formData.amount}
                onChange={handleChange}
                required
                
            />

            <select
  name="category"
  value={formData.category}
  onChange={handleChange}
className="
w-full
border
border-gray-300
dark:border-gray-600
rounded-lg
p-3
bg-white
dark:bg-gray-700
dark:text-white
outline-none
"
>
                <option>
                    Food
                </option>
                <option>
                    Transport
                </option>
                <option>
                    Shopping
                </option>
                <option>
                    Bills
                </option>
                <option>
                    Entertainment
                </option>
                <option>
                    Health
                </option>
                <option>
                    Education
                </option>
                <option>
                    Other
                </option>
            </select>

            <textarea
  name="description"
  placeholder="Description"
  value={formData.description}
  onChange={handleChange}
  className="
w-full
border
rounded-lg
p-3
bg-white
dark:bg-gray-700
dark:text-white
dark:border-gray-600
"
/>

            <button
                className="
bg-black
dark:bg-white
text-white
dark:text-black
px-5
py-3
rounded-lg
transition
"
            >
                {isEditing
                    ? "Update Expense"
                    : "Add Expense"}
            </button>

            {
                isEditing && (
                    <button
                        className="
  bg-red-500
  hover:bg-red-600
  transition-all
  text-white
  px-5
  py-3
  rounded-lg
  ml-2
  "
                        type="button"
                        onClick={() => {
                            setIsEditing(false);
                            setEditExpense(
                                null
                            );
                            onClose?.();

                            setFormData({
                                title: "",
                                amount: "",
                                category:
                                    "Food",
                                description:
                                    "",
                            });
                        }}
                    >
                        Cancel
                    </button>
                )
            }
        </form>
    );
};

export default ExpenseForm;