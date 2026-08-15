import { useState } from "react";
import {
  FaUserCircle,
  FaCamera,
  FaEnvelope,
  FaUser,
  FaSave,
} from "react-icons/fa";
import toast from "react-hot-toast";
import { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {
  updateProfile,
} from "../api/authApi";

const Profile = () => {
  const {
    user,
    updateUser,
  } = useAuth();

  const navigate = useNavigate();
  const [loading, setLoading] =
    useState(false);
    const fileInputRef = useRef(null);
const [profileImage,setProfileImage] =
useState(
  user?.avatar || ""
);
  const [formData, setFormData] =
    useState({
      name: user?.name || "",
      email: user?.email || "",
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

    const updatedUser = {
      name: formData.name,
      avatar: profileImage,
    };


    const res = await updateProfile(
      updatedUser
    );


    updateUser(
      res.data.user
    );


    toast.success(
      "Profile Updated Successfully"
    );


    setTimeout(() => {
      navigate("/");
    }, 1000);


  } catch(error) {

    console.log(error);

    toast.error(
      "Profile Update Failed"
    );

  }
};

  const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  const imageUrl =
    URL.createObjectURL(file);

  setProfileImage(imageUrl);
};

  return (
    <div
      className="
      min-h-screen
      bg-gray-100
      dark:bg-gray-950
      py-10
      px-5
      "
    >
      <div
        className="
        max-w-4xl
        mx-auto
        bg-white
        dark:bg-gray-900
        rounded-3xl
        shadow-xl
        overflow-hidden
        "
      >
        {/* Header */}

        <div
          className="
          h-40
          bg-gradient-to-r
          from-indigo-600
          via-purple-600
          to-blue-600
          relative
          "
        >
          <div
            className="
            absolute
            -bottom-14
            left-8
            "
          >
            <div className="relative">

  {profileImage ? (
  <img
    src={profileImage}
    alt="Profile"
    className="
      w-32
      h-32
      rounded-full
      object-cover
      border-4
      border-white
    "
  />
) : (
  <FaUserCircle
    size={120}
    className="
      text-white
      bg-gray-200
      rounded-full
    "
  />
)}

  <button
    type="button"
    onClick={() =>
      fileInputRef.current.click()
    }
    className="
      absolute
      bottom-1
      right-1
      bg-indigo-600
      p-3
      rounded-full
      text-white
      shadow-lg
      hover:bg-indigo-700
      transition
    "
  >
    <FaCamera />
  </button>

  <input
    ref={fileInputRef}
    type="file"
    accept="image/*"
    className="hidden"
    onChange={handleImageChange}
  />

</div>
          </div>
        </div>

        {/* Content */}

        <div className="pt-20 p-8">

          <h1
            className="
            text-3xl
            font-bold
            dark:text-white
            "
          >
            My Profile
          </h1>

          <p
            className="
            text-gray-500
            mt-2
            "
          >
            Manage your account information.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >
            {/* Name */}

            <div>

              <label
                className="
                font-semibold
                dark:text-white
                "
              >
                Full Name
              </label>

              <div
                className="
                mt-2
                flex
                items-center
                border
                rounded-xl
                overflow-hidden
                dark:border-gray-700
                "
              >
                <span
                  className="
                  px-4
                  text-gray-500
                  "
                >
                  <FaUser />
                </span>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="
                  w-full
                  p-4
                  bg-transparent
                  outline-none
                  dark:text-white
                  "
                />
              </div>

            </div>

            {/* Email */}

            <div>

              <label
                className="
                font-semibold
                dark:text-white
                "
              >
                Email Address
              </label>

              <div
                className="
                mt-2
                flex
                items-center
                border
                rounded-xl
                overflow-hidden
                dark:border-gray-700
                "
              >
                <span
                  className="
                  px-4
                  text-gray-500
                  "
                >
                  <FaEnvelope />
                </span>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="
                  w-full
                  p-4
                  bg-transparent
                  outline-none
                  dark:text-white
                  "
                />
              </div>

            </div>

            {/* Save Button */}

            <button
              disabled={loading}
              className="
              flex
              items-center
              gap-3
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              px-8
              py-4
              rounded-xl
              transition
              disabled:opacity-50
              "
            >
              <FaSave />

              {loading
                ? "Saving..."
                : "Save Changes"}
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;