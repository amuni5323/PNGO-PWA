// // middleware/authMiddleware.js
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const JWT_SECRET = process.env.JWT_SECRET || "replace_with_strong_secret";

// exports.protect = async (req, res, next) => {
//   try {
//     const auth = req.headers.authorization || "";
//     const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : null;
//     if (!token) return res.status(401).json({ message: "Not authorized" });

//     const decoded = jwt.verify(token, JWT_SECRET);
//     const user = await User.findById(decoded.id).select("-passwordHash");
//     if (!user) return res.status(401).json({ message: "Not authorized" });

//     req.user = user;
//     next();
//   } catch (err) {
//     console.error("Protect middleware error:", err);
//     res.status(401).json({ message: "Not authorized" });
//   }
// };


const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // expects "Bearer TOKEN"
  if (!token) return res.status(401).json({ message: "Not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");
    req.user = await User.findById(decoded.id).select('-passwordHash');
    next();
  } catch (err) {
    res.status(401).json({ message: "Not authorized" });
  }
};
