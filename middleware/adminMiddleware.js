const jwt = require("jsonwebtoken");

const adminMiddleware = async (req, res, next) => {
  let token = req.headers.authorization;

  if (!token) {
    return res.status(400).json({
      success: false,
      message: "Invalid Token",
    });
  }

  let decoded = jwt.verify(token, process.env.JWT_SECRET);

  if (decoded.role !== "admin") {
    return res.status(403).json({
      success: false,
      message: "You are not authorize as an admin",
    });
  } else next();
};

module.exports = adminMiddleware;
