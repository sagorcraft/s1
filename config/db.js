const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    console.log("Database Connected");
  } catch (error) {
    console.log(`Database not connected ${error.message}`);
    process.exit(1);
  }
};

module.exports = dbConnect;
