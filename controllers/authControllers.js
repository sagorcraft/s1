const User = require("../model/userModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const transporter = require("../config/nodemailer");
const otpGenerator = require("otp-generator");

// =========== Registration ===============
const registrationController = async (req, res) => {
  let { fullName, email, password, confirmPassword, terms } = req.body;

  if (!fullName || !email || !password || !confirmPassword || !terms) {
    return res.status(400).json({
      success: false,
      message: "please fill the all fields",
    });
  }

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Enter your valid email",
    });
  }

  let existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "This email is already exist",
    });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "please check your password",
    });
  }
  // password hash
  let hashedPassword = bcrypt.hashSync(password, 10);

  // otp generate
  const otp = otpGenerator.generate(6, {
    upperCaseAlphabets: false,
    lowerCaseAlphabets: false,
    specialChars: false,
  });

  // otp hash
  const hashedOtp = bcrypt.hashSync(otp, 10);

  // ============= User Create ================
  await User.create({
    fullName,
    email,
    password: hashedPassword,
    terms,
    otp,
    otp: hashedOtp,
  });

  // ============= Verify Token ================
  const verifyToken = jwt.sign(
    {
      email: email,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "5m",
    },
  );

  try {
    await transporter.sendMail({
      from: `"Example Team" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Verify Your Account",
      html: `<b>Registration Successful. Your OTP is ${otp}. It will expire in 5 minutes.</b>`,
    });
  } catch (err) {
    console.error("Error while sending mail:", err);
  }

  return res.status(201).json({
    success: true,
    message: "Registration Successful",
    verifyToken,
  });
};

// =========== Login ===============
const loginController = async (req, res) => {
  let { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Enter your email and password",
    });
  }

  let existUser = await User.findOne({ email });

  if (!existUser) {
    return res.status(400).json({
      success: false,
      message: "User not found",
    });
  }

  let isMatch = bcrypt.compareSync(password, existUser.password);

  if (!isMatch) {
    return res.status(400).json({
      success: false,
      message: "Please check your email and password",
    });
  }

  let accessToken = jwt.sign(
    {
      fullName: existUser.fullName,
      email: existUser.email,
      role: existUser.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );

  return res.status(200).json({
    success: true,
    message: "Login Successful",
    accessToken,
  });
};

module.exports = { registrationController, loginController };
