const DashboardHeader = ({
  expenseView,
}) => {

  const currentMonth =
    new Date().toLocaleString(
      "en-US",
      {
        month: "long",
        year: "numeric",
      }
    );

  return (
    <div className="mb-5">

      <h2
        className="
        text-2xl
        font-bold
        text-gray-800
        dark:text-white
        "
      >
        {
          expenseView === "monthly"
            ? `Current Month: ${currentMonth}`
            : `Current Year: ${new Date().getFullYear()}`
        }
      </h2>

      <p
        className="
        text-sm
        text-gray-500
        dark:text-gray-400
        mt-1
        "
      >
        Overview of your finances
      </p>

    </div>
  );
};

export default DashboardHeader;