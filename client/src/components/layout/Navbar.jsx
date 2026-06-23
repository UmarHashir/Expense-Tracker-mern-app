import { FaBars, FaSun, FaMoon,FaClock } from "react-icons/fa";
import { useState, useEffect } from "react";
const Navbar = ({
  setSidebarOpen,
  darkMode,
  toggleDarkMode,
}) => {

    const [currentTime, setCurrentTime] =
  useState(new Date());

useEffect(() => {
  const timer = setInterval(() => {
    setCurrentTime(new Date());
  }, 1000);

  return () => clearInterval(timer);
}, []);

const formattedDate =
  currentTime.toLocaleDateString(
    "en-PK",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

const formattedTime =
  currentTime.toLocaleTimeString(
    "en-PK",
    {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }
  );
  return (
    <nav
  className="
fixed
top-0
left-0
md:left-64
right-0
h-16
bg-white
dark:bg-gray-900
border-b
border-gray-200
dark:border-gray-800
z-40
flex
items-center
justify-between
px-6
shadow-sm
transition-colors
"
>
      <div className="flex items-center gap-3">
        <button
          onClick={() =>
            setSidebarOpen(true)
          }
          className="md:hidden"
        >
          <FaBars />
        </button>

        <div className="flex items-center gap-3">
  <FaClock
    className="
    text-2xl
    text-indigo-500
    dark:text-white
    "
  />

  <div>
    <h2 className="text-xl md:text-2xl font-bold dark:text-white">
      {formattedTime}
    </h2>

    <p className="text-sm text-gray-500 dark:text-gray-400">
      {formattedDate}
    </p>
  </div>
</div>
      </div>

      <button
        onClick={toggleDarkMode}
        className="p-2 rounded-lg border dark:text-white cursor-pointer"
      >
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
    </nav>
  );
};

export default Navbar;