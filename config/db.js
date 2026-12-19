const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("Database Connected");
  } catch (error) {
    console.error("Database not connected", error.message);
    throw error;
  }
};

module.exports = dbConnect;
