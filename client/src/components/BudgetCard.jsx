import {
  FaTrash,
  FaWallet,
  FaArrowUp,
  FaCheckCircle,
} from "react-icons/fa";

const BudgetCard = ({
  budget,
  spent = 0,
  onDelete,
}) => {

  const amount =
    Number(budget?.amount || 0);

  const spentAmount =
    Number(spent || 0);

  const percentage =
    amount > 0
      ? Math.min(
          (spentAmount / amount) * 100,
          100
        )
      : 0;

  const remaining =
    amount - spentAmount;

  const isOverBudget =
    spentAmount > amount;

  const isWarning =
    percentage >= 80 &&
    !isOverBudget;


  return (

    <div
      className="
        group
        bg-white
        dark:bg-gray-900
        rounded-3xl
        p-5
        sm:p-6
        border
        border-gray-200
        dark:border-gray-800
        shadow-sm
        hover:shadow-xl
        hover:-translate-y-1
        transition-all
        duration-300
      "
    >

      {/* Header */}

      <div
        className="
          flex
          items-start
          justify-between
          gap-4
        "
      >

        <div
          className="
            flex
            items-center
            gap-3
            min-w-0
          "
        >

          <div
            className="
              w-11
              h-11
              shrink-0
              rounded-2xl
              bg-indigo-100
              dark:bg-indigo-900/30
              text-indigo-600
              dark:text-indigo-400
              flex
              items-center
              justify-center
            "
          >
            <FaWallet />
          </div>


          <div className="min-w-0">

            <h2
              className="
                font-bold
                text-lg
                text-gray-900
                dark:text-white
                truncate
              "
            >
              {budget.category}
            </h2>

            <p
              className="
                text-xs
                text-gray-500
                dark:text-gray-400
                mt-0.5
              "
            >
              Monthly budget
            </p>

          </div>

        </div>


        <button
          type="button"
          onClick={() =>
            onDelete(budget._id)
          }
          className="
            shrink-0
            inline-flex
            items-center
            gap-2
            px-3
            py-2
            rounded-lg
            bg-red-50
            dark:bg-red-900/20
            text-red-600
            dark:text-red-400
            hover:bg-red-100
            dark:hover:bg-red-900/40
            transition
            text-sm
            font-medium
          "
        >
          <FaTrash />

          <span className="hidden sm:inline">
            Delete
          </span>

        </button>

      </div>


      {/* Amount Information */}

      <div
        className="
          mt-6
          grid
          grid-cols-2
          gap-4
        "
      >

        <div>

          <p
            className="
              text-xs
              text-gray-500
              dark:text-gray-400
            "
          >
            Budget
          </p>

          <p
            className="
              mt-1
              text-xl
              font-bold
              text-gray-900
              dark:text-white
            "
          >
            Rs{" "}
            {amount.toLocaleString()}
          </p>

        </div>


        <div className="text-right">

          <p
            className="
              text-xs
              text-gray-500
              dark:text-gray-400
            "
          >
            Spent
          </p>

          <p
            className="
              mt-1
              text-xl
              font-bold
              text-gray-900
              dark:text-white
            "
          >
            Rs{" "}
            {spentAmount.toLocaleString()}
          </p>

        </div>

      </div>


      {/* Progress */}

      <div className="mt-6">

        <div
          className="
            flex
            justify-between
            items-center
            mb-2
          "
        >

          <span
            className="
              text-sm
              font-medium
              text-gray-600
              dark:text-gray-300
            "
          >
            Spending Progress
          </span>

          <span
            className={`
              text-sm
              font-bold

              ${
                isOverBudget
                  ? "text-red-600 dark:text-red-400"
                  : isWarning
                  ? "text-yellow-600 dark:text-yellow-400"
                  : "text-green-600 dark:text-green-400"
              }
            `}
          >
            {Math.round(percentage)}%
          </span>

        </div>


        <div
          className="
            h-3
            w-full
            bg-gray-200
            dark:bg-gray-700
            rounded-full
            overflow-hidden
          "
        >

          <div
            style={{
              width: `${percentage}%`,
            }}
            className={`
              h-full
              rounded-full
              transition-all
              duration-500

              ${
                isOverBudget
                  ? "bg-red-500"
                  : isWarning
                  ? "bg-yellow-500"
                  : "bg-green-500"
              }
            `}
          />

        </div>

      </div>


      {/* Remaining */}

      <div
        className={`
          mt-5
          p-3
          rounded-xl
          flex
          items-center
          gap-3

          ${
            isOverBudget
              ? `
                bg-red-50
                dark:bg-red-900/20
                text-red-700
                dark:text-red-400
              `
              : `
                bg-green-50
                dark:bg-green-900/20
                text-green-700
                dark:text-green-400
              `
          }
        `}
      >

        {isOverBudget ? (
          <FaArrowUp />
        ) : (
          <FaCheckCircle />
        )}

        <div>

          <p className="text-xs opacity-75">
            {isOverBudget
              ? "Over Budget"
              : "Remaining"}
          </p>

          <p className="font-bold">
            Rs{" "}
            {Math.abs(
              remaining
            ).toLocaleString()}
          </p>

        </div>

      </div>

    </div>

  );

};

export default BudgetCard;