// // routes/adminDashboard.js
// const express = require("express");
// const router = express.Router();
// const { protect } = require("../middleware/authMiddleware");
// const adminController = require("../controllers/adminDashboardController");

// router.get("/dashboard", protect, adminController.getDashboard);
// router.get("/manage-users", protect, adminController.getAllUsers);
// router.post("/comment-user/:id", protect, adminController.addComment);

// module.exports = router;

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const adminController = require("../controllers/adminDashboardController");

router.get("/dashboard", protect, adminController.getDashboard);
router.get("/manage-users", protect, adminController.getAllUsers);
router.post("/comment-user/:id", protect, adminController.addComment);

module.exports = router;
