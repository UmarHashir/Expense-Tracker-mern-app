import {
  useState,
  useEffect,
} from "react";

import {
  createExpense,
  updateExpense,
} from "../api/expenseApi";

import toast from "react-hot-toast";

import ErrorMessage from "./ErrorMessage";

import {
  uploadImage,
} from "../api/uploadApi";

import {
  useFinance,
} from "../context/FinanceContext";

import {
  useExpenseModal,
} from "../context/ExpenseModalContext";


const ExpenseForm = ({
  onClose,
}) => {

const {
  refetchExpenses,
} = useFinance();

  const {
    isEditing,
    editExpense,
    closeModal,
  } = useExpenseModal();


  // -------------------------
  // ERROR
  // -------------------------

  const [error, setError] =
    useState("");


  // -------------------------
  // RECEIPT
  // -------------------------

  const [receipt, setReceipt] =
    useState(null);

  const [preview, setPreview] =
    useState("");


  // -------------------------
  // DATE
  // -------------------------

  const [expenseDate, setExpenseDate] =
    useState(
      new Date()
        .toISOString()
        .split("T")[0]
    );


  // -------------------------
  // CATEGORIES
  // -------------------------

  const expenseCategories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Education",
    "Travel",
    "Other",
  ];

  const incomeCategories = [
    "Salary",
    "Freelancing",
    "Business",
    "Investment",
    "Bonus",
    "Gift",
    "Other Income",
  ];


  // -------------------------
  // FORM DATA
  // -------------------------

  const [formData, setFormData] =
    useState({
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      description: "",

      recurring: {
        enabled: false,
        frequency: "Monthly",
      },
    });


  // -------------------------
  // LOAD EDIT DATA
  // -------------------------

  useEffect(() => {

    if (!editExpense) {
      return;
    }

    setFormData({
      title:
        editExpense.title || "",

      amount:
        editExpense.amount || "",

      type:
        editExpense.type || "expense",

      category:
        editExpense.category ||
        "Food",

      description:
        editExpense.description || "",

      recurring:
        editExpense.recurring || {
          enabled: false,
          frequency: "Monthly",
        },
    });


    setExpenseDate(
      editExpense.expenseDate
        ?.split("T")[0] ||
      new Date()
        .toISOString()
        .split("T")[0]
    );


    setPreview(
      editExpense.receipt?.url || ""
    );

    setReceipt(null);
    setError("");

  }, [editExpense]);


  // -------------------------
  // HANDLE INPUT
  // -------------------------

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;


    if (name === "type") {

      setFormData((prev) => ({
        ...prev,

        type: value,

        category:
          value === "expense"
            ? "Food"
            : "Salary",
      }));

      return;
    }


    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

  };


  // -------------------------
  // RECURRING TOGGLE
  // -------------------------

  const handleRecurringToggle =
    () => {

      setFormData((prev) => ({
        ...prev,

        recurring: {
          ...prev.recurring,

          enabled:
            !prev.recurring.enabled,
        },
      }));

    };


  // -------------------------
  // FREQUENCY
  // -------------------------

  const handleFrequencyChange =
    (e) => {

      setFormData((prev) => ({
        ...prev,

        recurring: {
          ...prev.recurring,

          frequency:
            e.target.value,
        },
      }));

    };


  // -------------------------
  // SUBMIT
  // -------------------------

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");


    try {

      // -------------------------
      // RECEIPT
      // -------------------------

      let receiptData =
        editExpense?.receipt || {
          public_id: "",
          url: "",
        };


      if (receipt) {

        const uploadRes =
          await uploadImage(receipt);

        receiptData =
          uploadRes.data.image;

      }


      // -------------------------
      // FINAL DATA
      // -------------------------

      const transactionData = {

        ...formData,

        amount:
          Number(formData.amount),

        expenseDate,

        receipt:
          receiptData,

      };


      // -------------------------
      // UPDATE
      // -------------------------

     if (isEditing) {

  await updateExpense(
  editExpense._id,
  {
    ...formData,
    expenseDate,
    receipt: receiptData,
  }
);

await refetchExpenses();

toast.success(
  "Expense Updated Successfully"
);

closeModal();

}

      // -------------------------
      // CREATE
      // -------------------------

      else {

  await createExpense({
  ...formData,
  expenseDate,
  receipt: receiptData,
});

await refetchExpenses();

toast.success(
  "Expense Added Successfully"
);

closeModal();
}
      // -------------------------
      // IMPORTANT
      // REFRESH FRONTEND STATE
      // -------------------------

      await fetchFinance();


      // -------------------------
      // RESET FORM
      // -------------------------

      setFormData({
        title: "",
        amount: "",
        type: "expense",
        category: "Food",
        description: "",

        recurring: {
          enabled: false,
          frequency: "Monthly",
        },
      });


      setExpenseDate(
        new Date()
          .toISOString()
          .split("T")[0]
      );

      setReceipt(null);

      setPreview("");

      setError("");


      // -------------------------
      // CLOSE MODAL
      // -------------------------

      closeModal();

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


  // -------------------------
  // IMAGE
  // -------------------------

  const handleImageChange =
    (e) => {

      const file =
        e.target.files?.[0];

      if (!file) {
        return;
      }

      setReceipt(file);

      setPreview(
        URL.createObjectURL(file)
      );

    };


  return (

    <form
      onSubmit={handleSubmit}
      className="
        bg-white
        dark:bg-gray-800
        p-6
        pb-8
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


      {/* TITLE */}

      <input
        type="text"
        name="title"
        placeholder="Expense Title"
        value={formData.title}
        onChange={handleChange}
        required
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
      />


      {/* AMOUNT */}

      <input
        type="number"
        name="amount"
        placeholder="Enter Amount"
        value={formData.amount}
        onChange={handleChange}
        required
        min="0"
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
      />


      {/* TYPE */}

      <div>

        <label
          className="
            font-medium
            dark:text-white
          "
        >
          Transaction Type
        </label>

        <select
          name="type"
          value={formData.type}
          onChange={handleChange}
          className="
            w-full
            mt-2
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-gray-700
            dark:text-white
          "
        >

          <option value="expense">
            Expense
          </option>

          <option value="income">
            Income
          </option>

        </select>

      </div>


      {/* CATEGORY */}

      <select
        name="category"
        value={formData.category}
        onChange={handleChange}
        required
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
        "
      >

        <option value="">
          Select Category
        </option>

        {(
          formData.type === "expense"
            ? expenseCategories
            : incomeCategories
        ).map((category) => (

          <option
            key={category}
            value={category}
          >
            {category}
          </option>

        ))}

      </select>


      {/* DATE */}

      <div>

        <label
          className="
            font-medium
            dark:text-white
          "
        >
          Transaction Date
        </label>

        <input
          type="date"
          value={expenseDate}
          onChange={(e) =>
            setExpenseDate(
              e.target.value
            )
          }
          className="
            w-full
            mt-2
            p-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-gray-900
            dark:text-white
          "
        />

      </div>


      {/* RECURRING */}

      <div
        className="
          border
          rounded-xl
          p-4
          space-y-4
          dark:border-gray-700
        "
      >

        <div
          className="
            flex
            justify-between
            items-center
          "
        >

          <div>

            <h3
              className="
                font-semibold
                dark:text-white
              "
            >
              Recurring Transaction
            </h3>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-gray-400
              "
            >
              Automatically repeat this transaction
            </p>

          </div>


          <label
            className="
              relative
              inline-flex
              items-center
              cursor-pointer
            "
          >

            <input
              type="checkbox"
              checked={
                formData.recurring.enabled
              }
              onChange={
                handleRecurringToggle
              }
              className="sr-only peer"
            />

            <div
              className="
                w-11
                h-6
                bg-gray-300
                dark:bg-gray-600
                rounded-full
                peer
                peer-checked:bg-indigo-600
                after:content-['']
                after:absolute
                after:top-[2px]
                after:left-[2px]
                after:bg-white
                after:w-5
                after:h-5
                after:rounded-full
                after:transition-all
                peer-checked:after:translate-x-5
              "
            />

          </label>

        </div>


        {formData.recurring.enabled && (

          <div>

            <label
              className="
                block
                mb-2
                font-medium
                dark:text-white
              "
            >
              Frequency
            </label>

            <select
              value={
                formData.recurring.frequency
              }
              onChange={
                handleFrequencyChange
              }
              className="
                w-full
                p-3
                rounded-xl
                border
                border-gray-300
                dark:border-gray-600
                bg-white
                dark:bg-gray-900
                dark:text-white
              "
            >

              <option value="Daily">
                Daily
              </option>

              <option value="Weekly">
                Weekly
              </option>

              <option value="Monthly">
                Monthly
              </option>

              <option value="Yearly">
                Yearly
              </option>

            </select>

          </div>

        )}

      </div>


      {/* DESCRIPTION */}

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


      {/* RECEIPT */}

      <div className="space-y-3">

        <label
          className="
            font-medium
            dark:text-white
          "
        >
          Receipt
        </label>

        <label
          className="
            flex
            flex-col
            justify-center
            items-center
            border-2
            border-dashed
            border-indigo-400
            rounded-2xl
            h-52
            cursor-pointer
            hover:bg-indigo-50
            dark:hover:bg-gray-800
            transition
            overflow-hidden
          "
        >

          {preview ? (

            <img
              src={preview}
              alt="Receipt preview"
              className="
                w-full
                h-full
                object-cover
                rounded-2xl
              "
            />

          ) : (

            <>
              <p className="text-5xl">
                📷
              </p>

              <p
                className="
                  mt-2
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Click to upload receipt
              </p>
            </>

          )}

          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleImageChange}
          />

        </label>

      </div>


      {/* BUTTONS */}

      <div
        className="
          flex
          flex-wrap
          gap-2
        "
      >

        <button
          type="submit"
          className="
            bg-black
            dark:bg-white
            text-white
            dark:text-black
            px-5
            py-3
            rounded-lg
            transition
            hover:opacity-90
          "
        >
          {isEditing
            ? "Update Transaction"
            : "Add Transaction"}
        </button>


        {isEditing && (

          <button
            type="button"
            onClick={closeModal}
            className="
              bg-red-500
              hover:bg-red-600
              transition-all
              text-white
              px-5
              py-3
              rounded-lg
            "
          >
            Cancel
          </button>

        )}

      </div>

    </form>

  );
};

export default ExpenseForm;