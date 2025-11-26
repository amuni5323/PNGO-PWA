// // controllers/adminDashboardController.js
// const User = require('../models/User');

// // Protected route: Admin home (basic)
// exports.getDashboard = async (req, res) => {
//   try {
//     // simple stats
//     const totalUsers = await User.countDocuments({ role: { $in: ["data-officer", "reviewer"] } });
//     res.json({ message: `Welcome ${req.user.name}`, totalUsers });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.getAllUsers = async (req, res) => {
//   try {
//     // Only allow admins to list users
//     if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

//     const users = await User.find({ role: { $in: ["data-officer", "reviewer"] } }).select("name email phone role createdAt comments");
//     res.json(users);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// exports.addComment = async (req, res) => {
//   try {
//     if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

//     const { id } = req.params;
//     const { text } = req.body;
//     if (!text) return res.status(400).json({ message: "Comment text required" });

//     const u = await User.findById(id);
//     if (!u) return res.status(404).json({ message: "User not found" });

//     u.comments.push({ text, date: new Date() });
//     await u.save();

//     res.json({ message: "Comment added" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server error" });
//   }
// };


const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: { $in: ["data-officer", "reviewer"] } });
    res.json({ message: `Welcome ${req.user.name}`, totalUsers });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

    const users = await User.find({ role: { $in: ["data-officer", "reviewer"] } })
      .select("name email phone role createdAt comments");
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.addComment = async (req, res) => {
  try {
    if (req.user.role !== "admin") return res.status(403).json({ message: "Forbidden" });

    const { id } = req.params;
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: "Comment text required" });

    const u = await User.findById(id);
    if (!u) return res.status(404).json({ message: "User not found" });

    u.comments.push({ text, date: new Date() });
    await u.save();

    res.json({ message: "Comment added" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
