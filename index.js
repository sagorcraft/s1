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
const app = express();

const multer = require("multer");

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

// login route
app.post("/login", loginController);

// category route
app.post("/create/category", adminMiddleware, categoryController);

// create todo route
app.post(
  "/create/todo",
  adminMiddleware,
  upload.single("photo"),
  createTodoController,
);

// server
const port = process.env.PORT || 5000;

// let startServer = async () => {
//   await dbConnect();

//   app.listen(port, () => {
//     console.log("Server running");
//   });
// };

// startServer();

dbConnect().then(() => {
  app.listen(port, () => console.log("Server running"));
});
