import {
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  useQueryClient,
} from "@tanstack/react-query";

import toast from "react-hot-toast";

import useIncome from "../hooks/useIncome";

import {
  deleteIncome,
} from "../api/incomeApi";

import {
  useIncomeModal,
} from "../context/IncomeContext";

const IncomeList = () => {

  // -------------------------
  // REACT QUERY
  // -------------------------

  const {
    data: income = [],
    isLoading,
  } = useIncome();

  const queryClient =
    useQueryClient();


  // -------------------------
  // INCOME MODAL
  // -------------------------

  const {
    openEditIncome,
  } = useIncomeModal();


  // -------------------------
  // DELETE
  // -------------------------

  const handleDelete = async (id) => {

    const confirmed =
      window.confirm(
        "Are you sure you want to delete this income?"
      );

    if (!confirmed) return;

    try {

      await deleteIncome(id);

      // Immediately refresh income everywhere
      await queryClient.invalidateQueries({
        queryKey: ["income"],
      });

      // Dashboard data
      await queryClient.invalidateQueries({
        queryKey: ["expenses"],
      });

      toast.success(
        "Income Deleted Successfully"
      );

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Failed to delete income"
      );

    }
  };


  // -------------------------
  // LOADING
  // -------------------------

  if (isLoading) {

    return (
      <div
        className="
          bg-white
          dark:bg-gray-900
          rounded-3xl
          border
          border-gray-200
          dark:border-gray-800
          p-10
          text-center
          text-gray-500
          dark:text-gray-400
        "
      >
        Loading income...
      </div>
    );

  }


  // -------------------------
  // EMPTY STATE
  // -------------------------

  if (income.length === 0) {

    return (
      <div
        className="
          bg-white
          dark:bg-gray-900
          rounded-3xl
          border
          border-dashed
          border-gray-300
          dark:border-gray-700
          p-10
          sm:p-16
          text-center
          shadow-sm
        "
      >

        <h2
          className="
            text-xl
            sm:text-2xl
            font-bold
            text-gray-800
            dark:text-white
          "
        >
          No Income Found
        </h2>

        <p
          className="
            mt-2
            text-sm
            sm:text-base
            text-gray-500
            dark:text-gray-400
          "
        >
          Start by adding your first income.
        </p>

      </div>
    );

  }


  // -------------------------
  // LIST
  // -------------------------

  return (

    <div
      className="
        bg-white
        dark:bg-gray-900
        rounded-3xl
        border
        border-gray-200
        dark:border-gray-800
        shadow-md
        overflow-hidden
      "
    >

      {/* =========================
          DESKTOP TABLE
      ========================= */}

      <div className="hidden md:block overflow-x-auto">

        <table className="w-full">

          <thead
            className="
              bg-gray-100
              dark:bg-gray-800
              text-gray-700
              dark:text-gray-200
            "
          >

            <tr>

              <th className="p-4 text-left">
                Source
              </th>

              <th className="p-4 text-left">
                Category
              </th>

              <th className="p-4 text-left">
                Amount
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {income.map((item) => (

              <tr
                key={item._id}
                className="
                  border-b
                  border-gray-200
                  dark:border-gray-800
                  hover:bg-gray-50
                  dark:hover:bg-gray-800/50
                  transition
                "
              >

                {/* SOURCE */}

                <td
                  className="
                    p-4
                    font-semibold
                    text-gray-800
                    dark:text-white
                  "
                >
                  {item.source}
                </td>


                {/* CATEGORY */}

                <td
                  className="
                    p-4
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  {item.category || "Income"}
                </td>


                {/* AMOUNT */}

                <td className="p-4">

                  <span
                    className="
                      inline-flex
                      px-3
                      py-1
                      rounded-full
                      bg-green-100
                      dark:bg-green-900/30
                      text-green-700
                      dark:text-green-400
                      font-semibold
                    "
                  >
                    + Rs{" "}
                    {Number(
                      item.amount || 0
                    ).toLocaleString()}
                  </span>

                </td>


                {/* DATE */}

                <td
                  className="
                    p-4
                    text-gray-600
                    dark:text-gray-400
                  "
                >
                  {item.incomeDate
                    ? new Date(
                        item.incomeDate
                      ).toLocaleDateString()
                    : "N/A"}
                </td>


                {/* ACTIONS */}

                <td className="p-4">

                  <div
                    className="
                      flex
                      gap-2
                    "
                  >

                    <button
                      type="button"
                      onClick={() =>
                        openEditIncome(item)
                      }
                      className="
                        inline-flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-lg
                        bg-indigo-500
                        hover:bg-indigo-600
                        text-white
                        font-medium
                        transition
                      "
                    >
                      <FaEdit />
                      Edit
                    </button>


                    <button
                      type="button"
                      onClick={() =>
                        handleDelete(
                          item._id
                        )
                      }
                      className="
                        inline-flex
                        items-center
                        gap-2
                        px-4
                        py-2
                        rounded-lg
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        font-medium
                        transition
                      "
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>


      {/* =========================
          MOBILE CARDS
      ========================= */}

      <div
        className="
          md:hidden
          divide-y
          divide-gray-200
          dark:divide-gray-800
        "
      >

        {income.map((item) => (

          <div
            key={item._id}
            className="
              p-5
              space-y-4
            "
          >

            <div
              className="
                flex
                justify-between
                items-start
                gap-4
              "
            >

              <div>

                <h3
                  className="
                    font-bold
                    text-gray-900
                    dark:text-white
                  "
                >
                  {item.source}
                </h3>

                <p
                  className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                    mt-1
                  "
                >
                  {item.category || "Income"}
                </p>

              </div>


              <span
                className="
                  whitespace-nowrap
                  px-3
                  py-1
                  rounded-full
                  bg-green-100
                  dark:bg-green-900/30
                  text-green-700
                  dark:text-green-400
                  font-semibold
                  text-sm
                "
              >
                + Rs{" "}
                {Number(
                  item.amount || 0
                ).toLocaleString()}
              </span>

            </div>


            <p
              className="
                text-sm
                text-gray-500
                dark:text-gray-400
              "
            >
              {item.incomeDate
                ? new Date(
                    item.incomeDate
                  ).toLocaleDateString()
                : "N/A"}
            </p>


            <div
              className="
                flex
                gap-2
              "
            >

              <button
                type="button"
                onClick={() =>
                  openEditIncome(item)
                }
                className="
                  flex-1
                  inline-flex
                  justify-center
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-lg
                  bg-indigo-500
                  hover:bg-indigo-600
                  text-white
                  font-medium
                  transition
                "
              >
                <FaEdit />
                Edit
              </button>


              <button
                type="button"
                onClick={() =>
                  handleDelete(
                    item._id
                  )
                }
                className="
                  flex-1
                  inline-flex
                  justify-center
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-lg
                  bg-red-500
                  hover:bg-red-600
                  text-white
                  font-medium
                  transition
                "
              >
                <FaTrash />
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );

};

export default IncomeList;