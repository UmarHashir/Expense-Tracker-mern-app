import { useEffect } from "react";

const DateRangeFilter = ({
  dateRange,
  setDateRange,
  customStartDate,
  setCustomStartDate,
  customEndDate,
  setCustomEndDate,
}) => {


  
  // Automatically clear invalid range
  useEffect(() => {

    if (
      customStartDate &&
      customEndDate &&
      customStartDate > customEndDate
    ) {
      setCustomEndDate("");
    }

  }, [
    customStartDate,
    customEndDate,
    setCustomEndDate,
  ]);


  return (

    <div
      className="
        flex
        flex-col
        gap-4
        sm:flex-row
        sm:items-end
        sm:justify-between
      "
    >

      {/* LEFT */}

      <div>

        <h3
          className="
            text-lg
            font-bold
            dark:text-white
          "
        >
          Financial Overview
        </h3>

        <p
          className="
            text-sm
            text-gray-500
            dark:text-gray-400
          "
        >
          Select a period to view your financial statistics
        </p>

      </div>


      {/* RIGHT */}

      <div
        className="
          flex
          flex-col
          sm:flex-row
          gap-3
        "
      >

        {/* PERIOD SELECT */}

        <select
          value={dateRange}
          onChange={(e) =>
            setDateRange(e.target.value)
          }
          className="
            px-4
            py-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-gray-800
            dark:text-white
            outline-none
            cursor-pointer
          "
        >

          <option value="last7Days">
            Last 7 Days
          </option>

          <option value="last15Days">
            Last 15 Days
          </option>

          <option value="thisMonth">
            This Month
          </option>

          <option value="lastMonth">
            Last Month
          </option>

          <option value="last3Months">
            Last 3 Months
          </option>

          <option value="thisYear">
            This Year
          </option>

          <option value="custom">
            Custom Range
          </option>

        </select>


        {/* CUSTOM DATES */}

        {dateRange === "custom" && (

          <div
            className="
              flex
              flex-col
              sm:flex-row
              gap-3
            "
          >

            {/* FROM */}

            <div>

              <label
                className="
                  block
                  text-xs
                  font-medium
                  text-gray-500
                  dark:text-gray-400
                  mb-1
                "
              >
                From
              </label>

              <input
                type="date"
                value={customStartDate}
                onChange={(e) =>
                  setCustomStartDate(
                    e.target.value
                  )
                }
                className="
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-gray-300
                  dark:border-gray-700
                  bg-white
                  dark:bg-gray-800
                  dark:text-white
                  outline-none
                "
              />

            </div>


            {/* TO */}

            <div>

              <label
                className="
                  block
                  text-xs
                  font-medium
                  text-gray-500
                  dark:text-gray-400
                  mb-1
                "
              >
                To
              </label>

              <input
                type="date"
                value={customEndDate}
                min={customStartDate || undefined}
                onChange={(e) =>
                  setCustomEndDate(
                    e.target.value
                  )
                }
                className="
                  px-4
                  py-3
                  rounded-xl
                  border
                  border-gray-300
                  dark:border-gray-700
                  bg-white
                  dark:bg-gray-800
                  dark:text-white
                  outline-none
                "
              />

            </div>

          </div>

        )}

      </div>

    </div>

  );
};

export default DateRangeFilter;