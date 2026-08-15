import {
  FaBars,
  FaSun,
  FaMoon,
  FaClock,
} from "react-icons/fa";

import {
  useTheme,
} from "../../context/ThemeContext";


import {
  useState,
  useEffect,
} from "react";

import ProfileDropdown from "../ProfileDropdown";

const Navbar = ({
  setSidebarOpen,
}) => {

   const {
    darkMode,
    toggleDarkMode,
  } = useTheme();

  const [currentTime, setCurrentTime] =
    useState(new Date());


  // -----------------------------
  // LIVE CLOCK
  // -----------------------------

  useEffect(() => {

    const timer =
      setInterval(() => {
        setCurrentTime(new Date());
      }, 1000);

    return () =>
      clearInterval(timer);

  }, []);


  // -----------------------------
  // DATE & TIME
  // -----------------------------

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
        z-40

        bg-white
        dark:bg-gray-900

        border-b
        border-gray-200
        dark:border-gray-800

        shadow-sm

        transition-colors
        duration-300

        flex
        items-center
        justify-between

        px-4
        sm:px-6
      "
    >

      {/* --------------------------------
          LEFT SIDE
      -------------------------------- */}

      <div
        className="
          flex
          items-center
          gap-3
          min-w-0
        "
      >

        {/* MOBILE MENU */}

        <button
          type="button"
          onClick={() =>
            setSidebarOpen(true)
          }
          className="
            md:hidden

            w-10
            h-10

            flex
            items-center
            justify-center

            rounded-xl

            text-gray-700
            dark:text-gray-200

            hover:bg-gray-100
            dark:hover:bg-gray-800

            transition
          "
          aria-label="Open sidebar"
        >

          <FaBars />

        </button>


        {/* CLOCK */}

        <div
          className="
            flex
            items-center
            gap-3
          "
        >

          <div
            className="
              hidden
              sm:flex

              w-10
              h-10

              items-center
              justify-center

              rounded-xl

              bg-indigo-50
              dark:bg-indigo-500/10

              text-indigo-600
              dark:text-indigo-400
            "
          >

            <FaClock />

          </div>


          <div
            className="
              min-w-0
            "
          >

            <h2
              className="
                text-base
                sm:text-xl

                font-bold

                text-gray-900
                dark:text-white

                leading-tight

                whitespace-nowrap
              "
            >

              {formattedTime}

            </h2>


            <p
              className="
                hidden
                sm:block

                text-xs
                sm:text-sm

                text-gray-500
                dark:text-gray-400

                truncate
              "
            >

              {formattedDate}

            </p>

          </div>

        </div>

      </div>


      {/* --------------------------------
          RIGHT SIDE
      -------------------------------- */}

      <div
        className="
          flex
          items-center
          gap-2
          sm:gap-4
        "
      >

        {/* DARK MODE */}

        <button
          type="button"
          onClick={toggleDarkMode}
          className="
            w-10
            h-10

            flex
            items-center
            justify-center

            rounded-xl

            border
            border-gray-200
            dark:border-gray-700

            bg-white
            dark:bg-gray-800

            text-gray-700
            dark:text-gray-200

            hover:bg-gray-100
            dark:hover:bg-gray-700

            hover:scale-105

            transition-all
            duration-200
          "
          aria-label="Toggle dark mode"
        >

          {darkMode
            ? <FaSun />
            : <FaMoon />
          }

        </button>


        {/* PROFILE */}

        <ProfileDropdown />

      </div>

    </nav>

  );

};


export default Navbar;