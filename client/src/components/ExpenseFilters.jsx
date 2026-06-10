const ExpenseFilters = ({
  search,
  setSearch,
  category,
  setCategory,
}) => {
  return (
    <div className="
      bg-white
      dark:bg-gray-900
      transition-colors
      duration-300
      p-4
      rounded-xl
      shadow
      mb-5
    ">
      <div className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Search expense..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
  border
  p-3
  rounded-lg
  w-full
  bg-white
  dark:bg-gray-800
  dark:text-white
  transition-colors
  duration-300
  "
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="
  border
  p-3
  rounded-lg
  w-full
  bg-white
  dark:bg-gray-800
  dark:text-white
  transition-colors
  duration-300
  "
        >
          <option value="">
            All Categories
          </option>

          <option value="Food">
            Food
          </option>

          <option value="Transport">
            Transport
          </option>

          <option value="Shopping">
            Shopping
          </option>

          <option value="Bills">
            Bills
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

          <option value="Health">
            Health
          </option>

          <option value="Education">
            Education
          </option>

          <option value="Other">
            Other
          </option>
        </select>
      </div>
    </div>
  );
};

export default ExpenseFilters;