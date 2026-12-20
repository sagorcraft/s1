const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../model/userModel");

const resetPasswordController = async (req, res) => {
  let { otp, newPassword, confirmPassword } = req.body;
  let token = req.headers.authorization;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Authorization token is required",
    });
  }

  if (!otp || !newPassword || !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Please fill in all fields",
    });
  }

  if (newPassword !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match",
    });
  }

  let decoded = jwt.verify(token, process.env.JWT_SECRET);

  let data = await User.findOne({ email: decoded.email });

  if (data && data.otp) {
    let isOTPMatch = bcrypt.compareSync(otp, data.otp);

    if (isOTPMatch) {
      let hashedPassword = bcrypt.hashSync(newPassword, 10);

      await User.findOneAndUpdate(
        { email: data.email },
        { password: hashedPassword, otp: null }
      );

      res.status(200).json({
        success: true,
        message: "Password reset successful",
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }
  } else {
    res.status(400).json({
      success: false,
      message: "Invalid request or OTP expired",
    });
  }
};

module.exports = resetPasswordController;
