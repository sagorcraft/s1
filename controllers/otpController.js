const User = require("../model/userModel");

const otpController = async (req, res) => {
  let { otp } = req.body;

  if (!otp) {
    return res.status(400).json({
      success: false,
      message: "Please enter your OTP",
    });
  }

  let data = await User.findOne({ otp: otp });

  if (data) {
    if (data.otpExpires && data.otpExpires < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP has expired",
      });
    }

    await User.findOneAndUpdate(
      { otp: otp },
      { verify: true, otp: null, otpExpires: null },
    );
    res.status(200).json({
      success: true,
      message: "Verified",
    });
  } else {
    res.status(400).json({
      success: false,
      message: "Not verified",
    });
  }
};

module.exports = otpController;
