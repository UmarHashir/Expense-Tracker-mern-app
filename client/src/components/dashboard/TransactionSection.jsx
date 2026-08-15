import ExpenseFilters from "../ExpenseFilters";
import ExpenseList from "../ExpenseList";

const TransactionSection = ({
  search,
  setSearch,
  category,
  setCategory,
  filteredExpenses,
  openAddModal,
}) => {
  return (
    <>
      {/* FILTER + BUTTON */}
      <div
        className="
        flex
        flex-col
        md:flex-row
        md:items-center
        md:justify-between
        gap-4
        "
      >
        <ExpenseFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

        <button
          onClick={openAddModal}
          className="
          bg-black
          dark:bg-white
          dark:text-black
          text-white
          px-5
          py-3
          rounded-lg
          hover:scale-105
          transition
          w-full
          md:w-auto
          "
        >
          + Add Expense
        </button>
      </div>

      {/* LIST */}
      <div className="mt-6">
        <ExpenseList
expenses={filteredExpenses}
/>
      </div>
    </>
  );
};

export default TransactionSection;