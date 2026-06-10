const SummaryCard = ({
  title,
  value,
}) => {
  return (
    <div className="text-gray-900
dark:text-white bg-white dark:bg-gray-800 p-5 rounded-xl shadow">
      <h3 className="text-gray-500">
        {title}
      </h3>

      <p className="text-2xl font-bold mt-2">
        {value}
      </p>
    </div>
  );
};

export default SummaryCard;