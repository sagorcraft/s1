const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  fullName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  terms: {
    type: Boolean,
    required: true,
    default: false,
  },
  role: {
    type: String,
    enum: ["admin", "viewer", "editor"],
    default: "viewer",
  },
  otp: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model("User", userSchema);
