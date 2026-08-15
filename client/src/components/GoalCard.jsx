import {
  FaCoins,
  FaTrash,
  FaEdit,
  FaCheckCircle,
} from "react-icons/fa";

import Confetti from "react-confetti";

import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

const GoalCard = ({
  goal,
  onAddMoney,
  onDelete,
  onEdit,
}) => {
  const savedAmount =
    Number(goal.savedAmount || 0);

  const targetAmount =
    Number(goal.targetAmount || 0);

  const percentage =
    targetAmount > 0
      ? Math.min(
          (savedAmount /
            targetAmount) *
            100,
          100
        )
      : 0;

  const completed =
    percentage >= 100;

  const remaining =
    Math.max(
      targetAmount - savedAmount,
      0
    );

  return (
    <div
      className="
        relative
        bg-white
        dark:bg-gray-900
        rounded-3xl
        border
        border-gray-200
        dark:border-gray-800
        shadow-sm
        p-5
        sm:p-6
        hover:shadow-xl
        transition-all
        duration-300
      "
    >
      {completed && (
        <Confetti
          recycle={false}
          numberOfPieces={220}
        />
      )}

      {/* TOP */}

      <div
        className="
          flex
          items-center
          gap-4
        "
      >
        {/* PROGRESS */}

        <div
          className="
            w-20
            h-20
            sm:w-24
            sm:h-24
            shrink-0
          "
        >
          <CircularProgressbar
            value={percentage}
            text={`${percentage.toFixed(
              0
            )}%`}
            styles={buildStyles({
              pathColor: completed
                ? "#22c55e"
                : "#6366f1",

              textColor: completed
                ? "#22c55e"
                : "#6366f1",

              trailColor:
                "#e5e7eb",

              strokeLinecap:
                "round",
            })}
          />
        </div>

        {/* TITLE */}

        <div className="min-w-0">
          <h2
            className="
              text-lg
              sm:text-xl
              font-bold
              text-gray-900
              dark:text-white
              break-words
            "
          >
            {goal.icon}{" "}
            {goal.title}
          </h2>

          <p
            className="
              mt-1
              text-sm
              text-gray-500
              dark:text-gray-400
            "
          >
            Rs{" "}
            {savedAmount.toLocaleString()}{" "}
            / Rs{" "}
            {targetAmount.toLocaleString()}
          </p>

          {completed && (
            <div
              className="
                inline-flex
                items-center
                gap-2
                mt-3
                bg-green-100
                dark:bg-green-900/30
                text-green-700
                dark:text-green-400
                px-3
                py-1.5
                rounded-full
                text-sm
                font-semibold
              "
            >
              <FaCheckCircle />

              Completed
            </div>
          )}
        </div>
      </div>

      {/* PROGRESS BAR */}

      <div className="mt-6">
        <div
          className="
            h-3
            rounded-full
            bg-gray-200
            dark:bg-gray-700
            overflow-hidden
          "
        >
          <div
            className="
              h-full
              bg-gradient-to-r
              from-indigo-500
              to-purple-600
              rounded-full
              transition-all
              duration-700
            "
            style={{
              width: `${percentage}%`,
            }}
          />
        </div>

        <div
          className="
            flex
            justify-between
            mt-2
            text-xs
            sm:text-sm
            text-gray-500
            dark:text-gray-400
          "
        >
          <span>
            Rs{" "}
            {savedAmount.toLocaleString()}
          </span>

          <span>
            {percentage.toFixed(1)}%
          </span>
        </div>
      </div>

      {/* INFO */}

      <div
        className="
          grid
          grid-cols-2
          gap-3
          mt-5
        "
      >
        <div
          className="
            rounded-xl
            bg-gray-100
            dark:bg-gray-800
            p-3
          "
        >
          <p
            className="
              text-xs
              text-gray-500
              dark:text-gray-400
            "
          >
            Remaining
          </p>

          <h4
            className="
              font-bold
              text-gray-900
              dark:text-white
              mt-1
              text-sm
              sm:text-base
            "
          >
            Rs{" "}
            {remaining.toLocaleString()}
          </h4>
        </div>

        <div
          className="
            rounded-xl
            bg-gray-100
            dark:bg-gray-800
            p-3
          "
        >
          <p
            className="
              text-xs
              text-gray-500
              dark:text-gray-400
            "
          >
            Deadline
          </p>

          <h4
            className="
              font-bold
              text-gray-900
              dark:text-white
              mt-1
              text-sm
              sm:text-base
            "
          >
            {goal.deadline
              ? new Date(
                  goal.deadline
                ).toLocaleDateString()
              : "--"}
          </h4>
        </div>
      </div>

      {/* ACTIONS */}

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-3
          gap-2
          mt-6
        "
      >
        <button
          type="button"
          onClick={() =>
            onAddMoney(goal)
          }
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            rounded-xl
            py-3
            px-3
            font-semibold
            transition
          "
        >
          <FaCoins />

          Add Savings
        </button>

        <button
          type="button"
          onClick={() =>
            onEdit(goal)
          }
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            bg-yellow-500
            hover:bg-yellow-600
            text-white
            rounded-xl
            py-3
            px-3
            font-semibold
            transition
          "
        >
          <FaEdit />

          Edit
        </button>

        <button
          type="button"
          onClick={() =>
            onDelete(goal._id)
          }
          className="
            inline-flex
            items-center
            justify-center
            gap-2
            bg-red-500
            hover:bg-red-600
            text-white
            rounded-xl
            py-3
            px-3
            font-semibold
            transition
          "
        >
          <FaTrash />

          Delete
        </button>
      </div>
    </div>
  );
};

export default GoalCard;