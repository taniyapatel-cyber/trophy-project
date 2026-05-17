const User = require("../models/user");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const crypto = require("crypto");

const sendEmail =
require("../utils/sendEmail");


// REGISTER + EMAIL VERIFY
const registerUser = async (
  req,
  res
) => {

  try {

    const {
      name,
      email,
      password,
    } = req.body;

    const existingUser =
      await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });

    }

    const salt =
      await bcrypt.genSalt(10);

    const hashedPassword =
      await bcrypt.hash(
        password,
        salt
      );

    // verification token
    const verificationToken =
      crypto.randomBytes(20)
      .toString("hex");

    const user = await User.create({

      name,

      email,

      password: hashedPassword,

      verificationToken,

    });

    // email verify link
    const verifyUrl =
`http://localhost:3000/api/auth/verify-email/${verificationToken}`;

    const message =
`Click link to verify email:\n\n${verifyUrl}`;

    await sendEmail(
      user.email,
      "Email Verification",
      message
    );

    res.status(201).json({

      message:
      "Registered. Verification email sent.",

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// VERIFY EMAIL
const verifyEmail = async (
  req,
  res
) => {

  try {

    const { token } = req.params;

    const user =
      await User.findOne({
        verificationToken: token,
      });

    if (!user) {

      return res.status(400).json({
        message: "Invalid Token",
      });

    }

    user.isVerified = true;

    user.verificationToken =
      undefined;

    await user.save();

    res.status(200).json({
      message:
      "Email Verified Successfully",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// LOGIN
const loginUser = async (
  req,
  res
) => {

  try {

    const { email, password } =
      req.body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: "Invalid Email",
      });

    }

    // email verify check
    if (!user.isVerified) {

      return res.status(400).json({
        message:
        "Please verify your email first",
      });

    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid Password",
      });

    }

    // JWT TOKEN
    const token = jwt.sign(

      { id: user._id },

      process.env.JWT_SECRET,

      {
        expiresIn: "7d",
      }

    );

    res.status(200).json({

      message: "Login Success",

      token,

      user,

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// FORGOT PASSWORD
const forgotPassword = async (
  req,
  res
) => {

  try {

    const { email } = req.body;

    const user =
      await User.findOne({ email });

    if (!user) {

      return res.status(404).json({
        message: "User not found",
      });

    }

    const resetToken =
      crypto.randomBytes(20)
      .toString("hex");

    user.resetPasswordToken =
      resetToken;

    user.resetPasswordExpire =
      Date.now() + 10 * 60 * 1000;

    await user.save();

    const resetUrl =
`http://localhost:5173/reset-password/${resetToken}`;

    const message =
`Reset Password Link:\n\n${resetUrl}`;

    await sendEmail(
      user.email,
      "Password Reset",
      message
    );

    res.status(200).json({
      message: "Reset Email Sent",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};


// RESET PASSWORD
const resetPassword = async (
  req,
  res
) => {

  try {

    const { token } = req.params;

    const { password } = req.body;

    const user =
      await User.findOne({

        resetPasswordToken: token,

        resetPasswordExpire: {
          $gt: Date.now(),
        },

      });

    if (!user) {

      return res.status(400).json({
        message:
        "Invalid or Expired Token",
      });

    }

    const salt =
      await bcrypt.genSalt(10);

    user.password =
      await bcrypt.hash(
        password,
        salt
      );

    user.resetPasswordToken =
      undefined;

    user.resetPasswordExpire =
      undefined;

    await user.save();

    res.status(200).json({
      message:
      "Password Reset Successful",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

module.exports = {

  registerUser,

  loginUser,

  forgotPassword,

  resetPassword,

  verifyEmail,

};