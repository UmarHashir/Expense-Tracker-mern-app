import {
  useEffect,
  useState,
} from "react";

import toast from "react-hot-toast";
import {
  useQueryClient,
} from "@tanstack/react-query";

import {
  createIncome,
  updateIncome,
} from "../api/incomeApi";

import {
  useIncomeModal,
} from "../context/IncomeContext";

import {
  useFinance,
} from "../context/FinanceContext";

const getToday = () => {
  return new Date()
    .toISOString()
    .split("T")[0];
};


const getInitialFormData = (
  income = null
) => {

  return {
    source:
      income?.source || "",

    amount:
      income?.amount || "",

    description:
      income?.description || "",

    incomeDate:
      income?.incomeDate
        ? income.incomeDate.split("T")[0]
        : getToday(),
  };

};


const IncomeForm = ({
  onClose,
}) => {

  const {
    editIncome,
    setEditIncome,
    setIsEditing,
    closeIncomeModal,
  } = useIncomeModal();

  const queryClient =
  useQueryClient();

  const {
  refetchIncome,
} = useFinance();

  const [
    formData,
    setFormData,
  ] = useState(
    getInitialFormData(editIncome)
  );


  const [
    loading,
    setLoading,
  ] = useState(false);


  
  // -------------------------
  // SYNC FORM WHEN EDIT CHANGES
  // -------------------------

  useEffect(() => {

    setFormData(
      getInitialFormData(
        editIncome
      )
    );

  }, [editIncome]);


  // -------------------------
  // HANDLE CHANGE
  // -------------------------

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  // -------------------------
  // RESET FORM
  // -------------------------

  const resetForm = () => {

    setFormData(
      getInitialFormData()
    );

    setEditIncome(null);

    setIsEditing(false);

  };


  // -------------------------
  // SUBMIT
  // -------------------------

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    setLoading(true);

    if (editIncome) {

      await updateIncome(
        editIncome._id,
        {
          source: formData.source,
          amount: Number(
            formData.amount
          ),
          description:
            formData.description,
          incomeDate:
            formData.incomeDate,
        }
      );

      await queryClient.invalidateQueries({
        queryKey: ["income"],
      });

      toast.success(
        "Income Updated Successfully"
      );

    } else {

      await createIncome({
        source: formData.source,
        amount: Number(
          formData.amount
        ),
        description:
          formData.description,
        incomeDate:
          formData.incomeDate,
      });

      await queryClient.invalidateQueries({
        queryKey: ["income"],
      });

      toast.success(
        "Income Added Successfully"
      );

    }

    await queryClient.invalidateQueries({
  queryKey: ["income"],
});

setEditIncome(null);

setIsEditing(false);

closeIncomeModal();

  } catch (error) {

    console.error(
      "Income submit error:",
      error
    );

    toast.error(
      error?.response?.data?.message ||
      "Something went wrong"
    );

  } finally {

    setLoading(false);

  }

};


  // -------------------------
  // CANCEL
  // -------------------------

  const handleCancel = () => {

    resetForm();

    onClose();

  };


  return (

    <form
      onSubmit={handleSubmit}
      className="
        space-y-5
      "
    >

      {/* SOURCE */}

      <div>

        <label
          className="
            block
            mb-2
            text-sm
            font-medium
            text-gray-700
            dark:text-gray-200
          "
        >
          Income Source
        </label>

        <input
          name="source"
          type="text"
          placeholder="e.g. Salary, Freelancing"
          value={formData.source}
          onChange={handleChange}
          required
          disabled={loading}
          className="
            w-full
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            text-gray-900
            dark:text-white
            placeholder-gray-400
            outline-none
            focus:ring-2
            focus:ring-indigo-500
            transition
          "
        />

      </div>


      {/* AMOUNT */}

      <div>

        <label
          className="
            block
            mb-2
            text-sm
            font-medium
            text-gray-700
            dark:text-gray-200
          "
        >
          Amount
        </label>

        <input
          name="amount"
          type="number"
          min="0"
          step="0.01"
          placeholder="Enter amount"
          value={formData.amount}
          onChange={handleChange}
          required
          disabled={loading}
          className="
            w-full
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            text-gray-900
            dark:text-white
            placeholder-gray-400
            outline-none
            focus:ring-2
            focus:ring-indigo-500
            transition
          "
        />

      </div>


      {/* DATE */}

      <div>

        <label
          className="
            block
            mb-2
            text-sm
            font-medium
            text-gray-700
            dark:text-gray-200
          "
        >
          Income Date
        </label>

        <input
          type="date"
          name="incomeDate"
          value={formData.incomeDate}
          onChange={handleChange}
          required
          disabled={loading}
          className="
            w-full
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            text-gray-900
            dark:text-white
            outline-none
            focus:ring-2
            focus:ring-indigo-500
            transition
          "
        />

      </div>


      {/* DESCRIPTION */}

      <div>

        <label
          className="
            block
            mb-2
            text-sm
            font-medium
            text-gray-700
            dark:text-gray-200
          "
        >
          Description
        </label>

        <textarea
          name="description"
          rows="4"
          placeholder="Add a description..."
          value={formData.description}
          onChange={handleChange}
          disabled={loading}
          className="
            w-full
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            text-gray-900
            dark:text-white
            placeholder-gray-400
            outline-none
            resize-none
            focus:ring-2
            focus:ring-indigo-500
            transition
          "
        />

      </div>


      {/* BUTTONS */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          gap-3
          pt-2
        "
      >

        <button
          type="submit"
          disabled={loading}
          className="
            flex-1
            bg-black
            dark:bg-white
            text-white
            dark:text-black
            py-3
            rounded-xl
            font-semibold
            hover:opacity-90
            active:scale-[0.98]
            transition
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
        >

          {loading
            ? "Saving..."
            : editIncome
              ? "Update Income"
              : "Add Income"}

        </button>


        {editIncome && (

          <button
            type="button"
            onClick={handleCancel}
            disabled={loading}
            className="
              flex-1
              bg-gray-200
              dark:bg-gray-700
              text-gray-800
              dark:text-white
              py-3
              rounded-xl
              font-semibold
              hover:bg-gray-300
              dark:hover:bg-gray-600
              transition
              disabled:opacity-50
            "
          >
            Cancel
          </button>

        )}

      </div>

    </form>

  );

};


export default IncomeForm;