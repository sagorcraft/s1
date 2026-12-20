const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../model/userModel");

const otpController = async (req, res) => {
  let { otp, verifyToken } = req.body;

  if (!otp || !verifyToken) {
    return res.status(400).json({
      success: false,
      message: "OTP & Token are required",
    });
  }
  let decoded = jwt.verify(verifyToken, process.env.JWT_SECRET);

  let data = await User.findOne({ email: decoded.email });

  if (data && data.otp) {
    let isOTPMatch = bcrypt.compareSync(otp, data.otp);
    if (isOTPMatch) {
      await User.findOneAndUpdate(
        { email: data.email },
        { verify: true, otp: null },
      );
      res.status(200).json({
        success: true,
        message: "Verified",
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
      message: "Not verified",
    });
  }
};

module.exports = otpController;
