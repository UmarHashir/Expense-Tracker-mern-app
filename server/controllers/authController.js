import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {
  DEMO_EMAIL,
  ensureDemoUser,
  seedDemoData,
} from "../utils/demoData.js";

// Generate JWT
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

// ================= Register =================
export const registerUser = async (
  req,
  res
) => {
  try {
    let {
      name,
      email,
      password,
    } = req.body;

    if (
      !name ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please fill all fields",
      });
    }

    name = name.trim();
    email = email
      .trim()
      .toLowerCase();

    if (email === DEMO_EMAIL) {
      return res.status(400).json({
        success: false,
        message:
          "This email is reserved for the demo account",
      });
    }

    const userExists =
      await User.findOne({
        email,
      });

    if (userExists) {
      return res.status(400).json({
        success: false,
        message:
          "User already exists",
      });
    }

    const user =
      await User.create({
        name,
        email,
        password,
      });

    res.status(201).json({
      success: true,
      message:
        "Registration successful",
      token: generateToken(
        user._id
      ),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isDemo: Boolean(user.isDemo),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= Login =================
export const loginUser = async (
  req,
  res
) => {
  try {
    let {
      email,
      password,
    } = req.body;

    if (
      !email ||
      !password
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please fill all fields",
      });
    }

    email = email
      .trim()
      .toLowerCase();

    const user =
      await User.findOne({
        email,
      });

    if (
      !user ||
      !(await user.comparePassword(
        password
      ))
    ) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Login successful",
      token: generateToken(
        user._id
      ),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isDemo: Boolean(user.isDemo),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= Demo Login =================
// One-click demo: seeds/resets a shared demo account with
// sample data and returns a normal auth token. The demo
// data is reset on every login, so visitors always see a
// clean, realistic dashboard. Set DEMO_LOGIN_ENABLED=false
// to disable.
export const demoLogin = async (
  req,
  res
) => {
  try {
    if (
      process.env.DEMO_LOGIN_ENABLED ===
      "false"
    ) {
      return res.status(403).json({
        success: false,
        message:
          "Demo login is disabled",
      });
    }

    const user =
      await ensureDemoUser();

    await seedDemoData(user._id);

    res.status(200).json({
      success: true,
      message:
        "Demo login successful",
      token: generateToken(
        user._id
      ),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isDemo: true,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= Current User =================
export const getMe = async (
  req,
  res
) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message:
          "Unauthorized",
      });
    }

    const user =
      await User.findById(
        req.user._id
      ).select("-password");

    res.status(200).json({
      success: true,
      user,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateProfile = async(req,res)=>{

    try{

        const user = await User.findById(
            req.user._id
        );


        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }

        if(user.isDemo){
            return res.status(403).json({
                success:false,
                message:"The demo account profile cannot be changed"
            });
        }


        user.name =
            req.body.name || user.name;


        user.avatar =
            req.body.avatar || user.avatar;


        await user.save();


        res.status(200).json({

            success:true,
            user

        });


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};