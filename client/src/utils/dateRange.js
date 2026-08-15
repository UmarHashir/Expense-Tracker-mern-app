export const getDateRange = (
  range,
  customStartDate = "",
  customEndDate = ""
) => {

  const now = new Date();

  const end = new Date(now);

  end.setHours(
    23,
    59,
    59,
    999
  );

  const start = new Date(now);


  switch (range) {

    // -------------------------
    // LAST 7 DAYS
    // -------------------------

    case "last7Days":

      start.setDate(
        now.getDate() - 6
      );

      break;


    // -------------------------
    // LAST 15 DAYS
    // -------------------------

    case "last15Days":

      start.setDate(
        now.getDate() - 14
      );

      break;


    // -------------------------
    // THIS MONTH
    // -------------------------

    case "thisMonth":

      start.setDate(1);

      break;


    // -------------------------
    // LAST MONTH
    // -------------------------

    case "lastMonth":

      start.setMonth(
        now.getMonth() - 1
      );

      start.setDate(1);

      end.setDate(0);

      break;


    // -------------------------
    // LAST 3 MONTHS
    // -------------------------

    case "last3Months":

      start.setMonth(
        now.getMonth() - 2
      );

      start.setDate(1);

      break;


    // -------------------------
    // THIS YEAR
    // -------------------------

    case "thisYear":

      start.setMonth(0);

      start.setDate(1);

      break;


    // -------------------------
    // CUSTOM RANGE
    // -------------------------

    case "custom":

      if (
        customStartDate &&
        customEndDate
      ) {

        const selectedStart =
          new Date(
            `${customStartDate}T00:00:00`
          );

        const selectedEnd =
          new Date(
            `${customEndDate}T23:59:59.999`
          );


        // Make sure dates are valid

        if (
          !Number.isNaN(
            selectedStart.getTime()
          ) &&
          !Number.isNaN(
            selectedEnd.getTime()
          ) &&
          selectedStart <= selectedEnd
        ) {

          return {
            start: selectedStart,
            end: selectedEnd,
          };

        }

      }

      // If custom dates aren't selected yet,
      // return an empty range so dashboard
      // doesn't show incorrect data.

      return {
        start: null,
        end: null,
      };


    // -------------------------
    // DEFAULT
    // -------------------------

    default:

      start.setDate(1);

      break;

  }


  start.setHours(
    0,
    0,
    0,
    0
  );


  return {
    start,
    end,
  };

};