const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const otpGenerator = require("otp-generator");
const User = require("../model/userModel");

const forgotPasswordController = async (req, res) => {
  let { email } = req.body;

  if (!email) {
    return res.status(400).json({
      success: false,
      message: "Please enter your email",
    });
  }

  let data = await User.findOne({ email: email });

  if (!data) {
    return res.status(404).json({
      success: false,
      message: "User not found with this email",
    });
  }

  // ৬ ডিজিটের নতুন OTP তৈরি
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  const hashedOtp = bcrypt.hashSync(otp, 10);

  // ডাটাবেসে নতুন hashedOtp সেভ করা
  await User.findOneAndUpdate({ email: email }, { otp: hashedOtp });

  // ৫ মিনিটের জন্য resetToken তৈরি
  const resetToken = jwt.sign({ email: email }, process.env.JWT_SECRET, {
    expiresIn: "5m",
  });

  try {
    await transporter.sendMail({
      from: `"Example Team" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Reset Your Password",
      html: `<b>Your Password Reset OTP is ${otp}. It will expire in 5 minutes.</b>`,
    });
  } catch (err) {
    console.error("Error while sending mail:", err);
  }

  return res.status(200).json({
    success: true,
    message: "OTP sent to your email",
    resetToken,
  });
};

module.exports = forgotPasswordController;
