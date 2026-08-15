import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();

  const { register } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await register(formData);

      toast.success(
        "Account Created Successfully"
      );

      navigate("/");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen
      flex
      items-center
      justify-center
      bg-gray-100
      dark:bg-gray-950
      p-4
    "
    >
      <div
        className="
        w-full
        max-w-md
        bg-white
        dark:bg-gray-900
        rounded-3xl
        shadow-2xl
        p-8
      "
      >
        <h1
          className="
          text-3xl
          font-bold
          text-center
          mb-2
          dark:text-white
        "
        >
          Create Account
        </h1>

        <p
          className="
          text-center
          text-gray-500
          mb-8
        "
        >
          Start managing your expenses
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="
            w-full
            border
            rounded-xl
            p-3
            bg-white
            dark:bg-gray-800
            dark:border-gray-700
            dark:text-white
          "
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="
            w-full
            border
            rounded-xl
            p-3
            bg-white
            dark:bg-gray-800
            dark:border-gray-700
            dark:text-white
          "
          />

          <div className="relative">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="
              w-full
              border
              rounded-xl
              p-3
              pr-12
              bg-white
              dark:bg-gray-800
              dark:border-gray-700
              dark:text-white
            "
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="
              absolute
              right-4
              top-1/2
              -translate-y-1/2
              text-gray-500
            "
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>
          </div>

          <button
            disabled={loading}
            className="
            w-full
            bg-indigo-600
            hover:bg-indigo-700
            text-white
            rounded-xl
            py-3
            transition
            disabled:opacity-50
          "
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>
        </form>

        <p
          className="
          text-center
          mt-6
          dark:text-gray-300
        "
        >
          Already have an account?{" "}
          <Link
            to="/login"
            className="
            text-indigo-600
            font-semibold
          "
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;