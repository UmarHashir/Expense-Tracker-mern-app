import {
  useState,
  useEffect,
} from "react";

import Modal from "react-modal";

Modal.setAppElement("#root");

const GoalModal = ({
  isOpen,
  onClose,
  onSubmit,
  editGoal,
}) => {
  const [form, setForm] =
    useState({
      title: "",
      targetAmount: "",
      deadline: "",
      icon: "🎯",
    });

  useEffect(() => {
    if (editGoal) {
      setForm({
        title:
          editGoal.title || "",

        targetAmount:
          editGoal.targetAmount || "",

        deadline:
          editGoal.deadline
            ? editGoal.deadline.split(
                "T"
              )[0]
            : "",

        icon:
          editGoal.icon || "🎯",
      });
    } else {
      setForm({
        title: "",
        targetAmount: "",
        deadline: "",
        icon: "🎯",
      });
    }
  }, [editGoal, isOpen]);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const submit = (e) => {
    e.preventDefault();

    onSubmit({
      ...form,
      targetAmount: Number(
        form.targetAmount
      ),
    });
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
        max-w-lg
        mx-auto
        mt-20
        sm:mt-24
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
          mb-6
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
          {editGoal
            ? "Edit Goal"
            : "Create Goal"}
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
          "
        >
          ✕
        </button>
      </div>

      <form
        onSubmit={submit}
        className="space-y-4"
      >
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Goal Name"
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

        <input
          name="targetAmount"
          type="number"
          min="1"
          value={form.targetAmount}
          onChange={handleChange}
          placeholder="Target Amount"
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

        <input
          name="deadline"
          type="date"
          value={form.deadline}
          onChange={handleChange}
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

        <input
          name="icon"
          value={form.icon}
          onChange={handleChange}
          placeholder="🎯"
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

        <div
          className="
            flex
            gap-3
            pt-2
          "
        >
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

          <button
            type="submit"
            className="
              flex-1
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            {editGoal
              ? "Update Goal"
              : "Create Goal"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default GoalModal;