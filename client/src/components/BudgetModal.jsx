import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

const BudgetModal = ({
  isOpen,
  onClose,
  onSubmit,
}) => {

  const currentYear = new Date().getFullYear();

  const [form, setForm] = useState({
    category: "",
    amount: "",
    month: "",
    year: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Require all fields
    if (
      !form.category ||
      !form.amount ||
      !form.month ||
      !form.year
    ) {
      return;
    }

    await onSubmit({
      category: form.category,
      amount: Number(form.amount),
      month: Number(form.month),
      year: Number(form.year),
    });

    // Reset after successful submission
    setForm({
      category: "",
      amount: "",
      month: "",
      year: "",
    });
  };

  const handleClose = () => {

    setForm({
      category: "",
      amount: "",
      month: "",
      year: "",
    });

    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={handleClose}

      className="
        bg-white
        dark:bg-gray-900
        w-full
        max-w-md
        mx-auto
        my-6
        sm:my-16
        rounded-3xl
        p-5
        sm:p-6
        outline-none
        shadow-2xl
        max-h-[90vh]
        overflow-y-auto
      "

      overlayClassName="
        fixed
        inset-0
        z-50
        bg-black/60
        backdrop-blur-sm
        flex
        items-start
        justify-center
        overflow-y-auto
        p-4
      "
    >

      {/* HEADER */}

      <div className="
        flex
        justify-between
        items-center
        mb-6
      ">

        <div>

          <h2 className="
            text-2xl
            font-bold
            text-gray-900
            dark:text-white
          ">
            Create Budget
          </h2>

          <p className="
            mt-1
            text-sm
            text-gray-500
            dark:text-gray-400
          ">
            Set a spending limit for a specific month.
          </p>

        </div>

        <button
          type="button"
          onClick={handleClose}
          className="
            w-9
            h-9
            rounded-full
            flex
            items-center
            justify-center
            text-gray-500
            hover:bg-gray-100
            dark:text-gray-400
            dark:hover:bg-gray-800
            transition
          "
        >
          ✕
        </button>

      </div>


      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        {/* CATEGORY */}

        <div>

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-200
          ">
            Category
          </label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
            className="
              w-full
              border
              border-gray-300
              dark:border-gray-700
              rounded-xl
              p-3
              bg-white
              dark:bg-gray-800
              text-gray-900
              dark:text-white
              outline-none
              focus:ring-2
              focus:ring-indigo-500
            "
          >

            <option value="">
              Select Category
            </option>

            <option value="Food">
              Food
            </option>

            <option value="Shopping">
              Shopping
            </option>

            <option value="Transport">
              Transport
            </option>

            <option value="Bills">
              Bills
            </option>

            <option value="Entertainment">
              Entertainment
            </option>

            <option value="Health">
              Health
            </option>

            <option value="Education">
              Education
            </option>

            <option value="Travel">
              Travel
            </option>

            <option value="Other">
              Other
            </option>

          </select>

        </div>


        {/* AMOUNT */}

        <div>

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-200
          ">
            Budget Amount
          </label>

          <input
            name="amount"
            type="number"
            min="1"
            placeholder="Enter budget amount"
            value={form.amount}
            onChange={handleChange}
            required
            className="
              w-full
              border
              border-gray-300
              dark:border-gray-700
              rounded-xl
              p-3
              bg-white
              dark:bg-gray-800
              text-gray-900
              dark:text-white
              placeholder-gray-400
              outline-none
              focus:ring-2
              focus:ring-indigo-500
            "
          />

        </div>


        {/* MONTH */}

        <div>

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-200
          ">
            Which Month?
          </label>

          <select
            name="month"
            value={form.month}
            onChange={handleChange}
            required
            className="
              w-full
              border-2
              border-indigo-300
              dark:border-indigo-700
              rounded-xl
              p-3
              bg-white
              dark:bg-gray-800
              text-gray-900
              dark:text-white
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              cursor-pointer
            "
          >

            <option value="">
              Select Budget Month
            </option>

            <option value="1">
              January
            </option>

            <option value="2">
              February
            </option>

            <option value="3">
              March
            </option>

            <option value="4">
              April
            </option>

            <option value="5">
              May
            </option>

            <option value="6">
              June
            </option>

            <option value="7">
              July
            </option>

            <option value="8">
              August
            </option>

            <option value="9">
              September
            </option>

            <option value="10">
              October
            </option>

            <option value="11">
              November
            </option>

            <option value="12">
              December
            </option>

          </select>

        </div>


        {/* YEAR */}

        <div>

          <label className="
            block
            mb-2
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-200
          ">
            Which Year?
          </label>

          <select
            name="year"
            value={form.year}
            onChange={handleChange}
            required
            className="
              w-full
              border-2
              border-indigo-300
              dark:border-indigo-700
              rounded-xl
              p-3
              bg-white
              dark:bg-gray-800
              text-gray-900
              dark:text-white
              outline-none
              focus:ring-2
              focus:ring-indigo-500
              cursor-pointer
            "
          >

            <option value="">
              Select Budget Year
            </option>

            <option value={currentYear}>
              {currentYear}
            </option>

            <option value={currentYear + 1}>
              {currentYear + 1}
            </option>

            <option value={currentYear + 2}>
              {currentYear + 2}
            </option>

          </select>

        </div>


        {/* SAVE */}

        <button
          type="submit"
          className="
            w-full
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            py-3
            rounded-xl
            font-semibold
            transition
            shadow-sm
          "
        >
          Save Budget
        </button>


        {/* CANCEL */}

        <button
          type="button"
          onClick={handleClose}
          className="
            w-full
            border
            border-gray-300
            dark:border-gray-700
            text-gray-700
            dark:text-gray-200
            py-3
            rounded-xl
            font-semibold
            hover:bg-gray-100
            dark:hover:bg-gray-800
            transition
          "
        >
          Cancel
        </button>

      </form>

    </Modal>
  );
};

export default BudgetModal;