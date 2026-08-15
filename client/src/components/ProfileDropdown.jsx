import { useState, useRef, useEffect } from "react";
import {
  FaUserCircle,
  FaUser,
  FaCog,
  FaWallet,
  FaSignOutAlt,
  FaChevronDown,
} from "react-icons/fa";

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProfileDropdown = () => {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [open, setOpen] =
    useState(false);

  const dropdownRef =
    useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          e.target
        )
      ) {
        setOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handler
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handler
      );
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      ref={dropdownRef}
      className="relative"
    >
      <button
        onClick={() =>
          setOpen(!open)
        }
        className="
        flex
        items-center
        gap-3
        px-3
        py-2
        rounded-xl
        hover:bg-gray-100
        dark:hover:bg-gray-800
        transition
        "
      >
        {user?.avatar ? (
  <img
    src={user.avatar}
    alt="Profile"
    className="
    w-9
    h-9
    rounded-full
    object-cover
    border
    border-indigo-500
    "
  />
) : (
  <FaUserCircle
    size={34}
    className="text-indigo-600"
  />
)}

        <div className="hidden md:block text-left">

          <h4 className="font-semibold dark:text-white">
            {user?.name}
          </h4>

          <p className="text-xs text-gray-500">
            {user?.email}
          </p>

        </div>

        <FaChevronDown
          className="dark:text-white"
        />
      </button>

      {open && (
        <div
          className="
          absolute
          right-0
          mt-3
          w-72
          bg-white
          dark:bg-gray-900
          rounded-2xl
          shadow-2xl
          border
          border-gray-200
          dark:border-gray-700
          overflow-hidden
          z-50
          "
        >
          <div className="p-5 border-b dark:border-gray-700">

            <div className="flex items-center gap-3">

              {user?.avatar ? (
  <img
    src={user.avatar}
    alt="Profile"
    className="
    w-12
    h-12
    rounded-full
    object-cover
    border
    border-indigo-500
    "
  />
) : (
  <FaUserCircle
    size={45}
    className="text-indigo-600"
  />
)}

              <div>

                <h3 className="font-bold dark:text-white">
                  {user?.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {user?.email}
                </p>

              </div>

            </div>

          </div>

          <Link
            to="/profile"
            className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
          >
            <FaUser />
            My Profile
          </Link>

          <Link
            to="/settings"
            className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
          >
            <FaCog />
            Settings
          </Link>

          <Link
            to="/"
            className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
          >
            <FaWallet />
            Dashboard
          </Link>

          <Link
            to="/expenses"
            className="flex items-center gap-3 px-5 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 dark:text-white"
          >
            <FaWallet />
            Expenses
          </Link>

          <button
            onClick={handleLogout}
            className="
            flex
            items-center
            gap-3
            w-full
            px-5
            py-3
            text-red-600
            hover:bg-red-50
            dark:hover:bg-red-900/20
            "
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;