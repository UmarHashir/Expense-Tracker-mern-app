import {
    useExpense,
} from "../context/ExpenseContext";
import toast from "react-hot-toast";
import {
    deleteExpense,
} from "../api/expenseApi";

const ExpenseItem = ({
    expense,
}) => {
    const {
        fetchExpenses,
        setEditExpense,
        setIsEditing,
    } = useExpense();

    const handleDelete =
        async () => {
            const confirmDelete =
                window.confirm(
                    "Delete this expense?"
                );

            if (!confirmDelete)
                return;

            try {
                await deleteExpense(
                    expense._id
                );

                toast.success(
  "Expense Deleted Successfully"
);

                fetchExpenses();
            } catch (error) {
                console.log(error);
            }
        };

    const handleEdit = () => {
        setEditExpense(expense);
        setIsEditing(true);
        
    };

    return (
        <div
             className="
  bg-white
  dark:bg-gray-800
  rounded-xl
  shadow
  p-5
  mb-4
  transition-colors
  duration-300
  "
           
        >
            <h4 
            className="
  text-lg
  font-semibold
  text-gray-900
  dark:text-white
  "
            >
                {expense.title}
            </h4>

            <p  className="
  text-gray-600
  dark:text-gray-300
  "
            >
                Rs.
                {expense.amount}
            </p>

            <p className="
  text-gray-600
  dark:text-gray-300
  ">
                {expense.category}
            </p>

            <p
  className="
  text-gray-500
  dark:text-gray-400
  "
>
  {expense.description}
</p>
            <button
                className="
 bg-blue-500
 text-white
 px-4
 py-2
 rounded
 mr-2
 "
                onClick={handleEdit}
            >
                Edit
            </button>

            <button
                className="
 bg-red-500
 text-white
 px-4
 py-2
 rounded
 "
                onClick={
                    handleDelete
                }
            >
                Delete
            </button>
        </div>
    );
};

export default ExpenseItem;