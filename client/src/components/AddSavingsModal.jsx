import {
  useState,
  useEffect,
} from "react";

import Modal from "react-modal";

Modal.setAppElement("#root");

const AddSavingsModal = ({
  isOpen,
  onClose,
  goal,
  onSave,
}) => {
  const [amount, setAmount] =
    useState("");

  useEffect(() => {
    if (isOpen) {
      setAmount("");
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const value = Number(amount);

    if (!value || value <= 0) {
      return;
    }

    onSave(value);
  };

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="
        bg-white
        dark:bg-gray-900
        w-[calc(100%-2rem)]
        sm:w-full
        max-w-md
        mx-auto
        mt-24
        rounded-3xl
        p-5
        sm:p-6
        outline-none
        shadow-2xl
      "
      overlayClassName="
        fixed
        inset-0
        bg-black/60
        z-50
        flex
        items-start
        justify-center
        overflow-y-auto
        py-8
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
            text-xl
            sm:text-2xl
            font-bold
            text-gray-900
            dark:text-white
          "
        >
          💰 Add Savings
        </h2>

        <button
          type="button"
          onClick={onClose}
          className="
            text-gray-500
            dark:text-gray-400
            hover:text-gray-900
            dark:hover:text-white
            text-xl
          "
        >
          ✕
        </button>
      </div>

      <p
        className="
          text-gray-500
          dark:text-gray-400
          mb-6
        "
      >
        Add money to{" "}
        <span
          className="
            font-semibold
            text-gray-800
            dark:text-gray-200
          "
        >
          {goal?.title}
        </span>
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        <input
          type="number"
          min="1"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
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
        />

        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="
              flex-1
              border
              border-gray-300
              dark:border-gray-700
              text-gray-700
              dark:text-white
              rounded-xl
              py-3
              font-semibold
              hover:bg-gray-100
              dark:hover:bg-gray-800
              transition
            "
          >
            Cancel
          </button>

          <button
            type="submit"
            className="
              flex-1
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              rounded-xl
              py-3
              font-semibold
              transition
            "
          >
            Save
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default AddSavingsModal;