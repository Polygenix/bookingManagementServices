const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Rider = require("../models/Rider");

exports.authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Token required"
      });
    }

    const token = header.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    let user;
    if (decoded.userId) {
      user = await User.findById(decoded.userId)
        .select("_id name email role");
    } else if (decoded.riderId) {
      user = await Rider.findById(decoded.riderId)
        .select("_id name email vehicleType");
      if (user) {
        user.role = "rider";
      }
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found"
      });
    }

    req.user = user;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

exports.authorize = (...allowedRoles) => {
  return (req, res, next) => {
    const role = req.user && req.user.role;

    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({
        success: false,
        message: "Access denied"
      });
    }

    next();
  };
};