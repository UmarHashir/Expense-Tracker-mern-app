import {
    FaWallet,
    FaTimes,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
const Sidebar = ({
    sidebarOpen,
    setSidebarOpen,
}) => {
    return (
        <>
            {/* Overlay */}

            {sidebarOpen && (
                <div
                    className="
          fixed
          inset-0
          bg-black/40
          z-40
          md:hidden
          "
                    onClick={() =>
                        setSidebarOpen(false)
                    }
                />
            )}

            <aside
                className={`
        fixed
        top-0
        left-0
        h-full
        w-64
        bg-white
        dark:bg-gray-900
        shadow-lg
        z-50
        text-black
dark:text-white

        transform
        transition-transform
        duration-300

        ${sidebarOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }

        md:translate-x-0
        md:static
        `}
            >
                <div
                    className="
          flex
          justify-between
          items-center
          p-5
          "
                >
                    <div
                        className="
            flex
            items-center
            gap-2
            "
                    >
                        <FaWallet />

                        <h2
                            className="
              text-lg
              font-bold
              "
                        >
                            Expense Tracker
                        </h2>
                    </div>

                    <button
                        className="md:hidden"
                        onClick={() =>
                            setSidebarOpen(false)
                        }
                    >
                        <FaTimes />
                    </button>
                </div>

                <ul className="p-5 space-y-3">

    <li>
        <NavLink
            to="/"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
            }
        >
            Dashboard
        </NavLink>
    </li>

    <li>
        <NavLink
            to="/expenses"
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                        ? "bg-black text-white dark:bg-white dark:text-black"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800"
                }`
            }
        >
            Expenses
        </NavLink>
    </li>

    

</ul>
            </aside>
        </>
    );
};

export default Sidebar;