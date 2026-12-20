const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const otpGenerator = require("otp-generator");
const User = require('../model/userModel');

const forgotPasswordController = async (req, res)=> {
    let {email} = req.body;

}

module.exports = forgotPasswordController;