import {
  FaWallet,
  FaTimes,
  FaMoneyBillWave,
  FaChartPie,
  FaBullseye,
  FaHome,
  FaReceipt,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}) => {

  const navItems = [
    {
      path: "/",
      label: "Dashboard",
      icon: FaHome,
    },
    {
      path: "/expenses",
      label: "Expenses",
      icon: FaReceipt,
    },
    {
      path: "/income",
      label: "Income",
      icon: FaMoneyBillWave,
    },
    {
      path: "/budgets",
      label: "Budget",
      icon: FaChartPie,
    },
    {
      path: "/goals",
      label: "Goals",
      icon: FaBullseye,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}

      {sidebarOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/50
            backdrop-blur-sm
            z-40
            md:hidden
          "
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed
          top-0
          left-0
          h-screen
          w-64
          bg-white
          dark:bg-gray-900
          text-gray-900
          dark:text-white
          shadow-xl
          border-r
          border-gray-200
          dark:border-gray-800
          z-50

          transform
          transition-transform
          duration-300
          ease-in-out

          ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }

          md:translate-x-0
        `}
      >

        {/* Logo */}

        <div
          className="
            h-20
            flex
            items-center
            justify-between
            px-5
            border-b
            border-gray-200
            dark:border-gray-800
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                w-10
                h-10
                rounded-xl
                bg-black
                dark:bg-white
                text-white
                dark:text-black
                flex
                items-center
                justify-center
              "
            >
              <FaWallet />
            </div>

            <div>

              <h2
                className="
                  text-lg
                  font-bold
                  leading-tight
                "
              >
                Expense Tracker
              </h2>

              <p
                className="
                  text-xs
                  text-gray-500
                  dark:text-gray-400
                "
              >
                Manage your finances
              </p>

            </div>

          </div>

          {/* Mobile Close */}

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="
              md:hidden
              p-2
              rounded-lg
              text-gray-500
              hover:bg-gray-100
              dark:hover:bg-gray-800
              dark:text-gray-400
              transition
            "
          >
            <FaTimes />
          </button>

        </div>


        {/* Navigation */}

        <nav className="p-4">

          <p
            className="
              px-4
              mb-3
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-gray-400
              dark:text-gray-500
            "
          >
            Main Menu
          </p>


          <ul className="space-y-2">

            {navItems.map((item) => {

              const Icon = item.icon;

              return (
                <li key={item.path}>

                  <NavLink
                    to={item.path}
                    onClick={() =>
                      setSidebarOpen(false)
                    }
                    className={({ isActive }) =>
                      `
                        flex
                        items-center
                        gap-3
                        px-4
                        py-3
                        rounded-xl
                        font-medium
                        transition-all
                        duration-200

                        ${
                          isActive
                            ? `
                              bg-black
                              text-white
                              shadow-md
                              dark:bg-white
                              dark:text-black
                            `
                            : `
                              text-gray-600
                              dark:text-gray-300
                              hover:bg-gray-100
                              dark:hover:bg-gray-800
                              hover:text-black
                              dark:hover:text-white
                            `
                        }
                      `
                    }
                  >

                    <Icon className="text-lg" />

                    <span>
                      {item.label}
                    </span>

                  </NavLink>

                </li>
              );

            })}

          </ul>

        </nav>

      </aside>
    </>
  );
};

export default Sidebar;