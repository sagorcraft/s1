require("dotenv").config();
const express = require("express");
const dbConnect = require("./config/db");
const {
  registrationController,
  loginController,
} = require("./controllers/authControllers");
const {
  categoryController,
  createTodoController,
} = require("./controllers/appControllers");
const adminMiddleware = require("./middleware/adminMiddleware");
const multer = require("multer");
const otpController = require("./controllers/otpController");
const forgotPasswordController = require("./controllers/forgotPasswordController");
const resetPasswordController = require("./controllers/resetPasswordController");
const allTodoController = require("./controllers/allTodoController");
const deleteTodoController = require("./controllers/deleteTodoController");
const app = express();

// ============ Multer ===============
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// middleware
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// registration route
app.post("/registration", registrationController);

// otp verification route
app.post("/otp/verify", otpController);

// login route
app.post("/login", loginController);

// forgot password route
app.post("/forgot/password", forgotPasswordController);

// reset password route
app.post("/reset/password", resetPasswordController);

// category route
app.post("/create/category", adminMiddleware, categoryController);

// create todo route
app.post(
  "/create/todo",
  adminMiddleware,
  upload.single("photo"),
  createTodoController,
);

// get all todo route
app.get("/all/todo", allTodoController);

// delete todo route
app.post("/delete/todo/:id", deleteTodoController);

// server
const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await dbConnect();

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error("Server failed:", error.message);

    process.exit(1);
  }
};

startServer();

// dbConnect().then(() => {
//   app.listen(port, () => console.log("Server running"));
// });
