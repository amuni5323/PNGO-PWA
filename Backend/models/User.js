// // Backend/models/User.js
// const mongoose = require('mongoose');
// const bcrypt = require('bcryptjs');

// const userSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   phone: { type: String },
//   passwordHash: { type: String, required: true },
//   role: { type: String, enum: ['admin', 'data-officer', 'reviewer'], default: 'data-officer' },
//   createdAt: { type: Date, default: Date.now },
//   comments: [{ text: String, date: { type: Date, default: Date.now } }]
// });

// // Hash passwordHash before save if modified
// userSchema.pre('save', async function (next) {
//   if (!this.isModified('passwordHash')) return next();
//   this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
//   next();
// });

// // Compare password
// userSchema.methods.comparePassword = async function (plainPassword) {
//   return await bcrypt.compare(plainPassword, this.passwordHash);
// };

// // EXPORT safely - reuse compiled model if it exists
// module.exports = mongoose.models.User || mongoose.model('User', userSchema);

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['admin', 'data-officer', 'reviewer'], default: 'data-officer' },
  createdAt: { type: Date, default: Date.now },
  comments: [{ text: String, date: { type: Date, default: Date.now } }]
});

// Hash password before save if modified
userSchema.pre('save', async function (next) {
  if (!this.isModified('passwordHash')) return next();
  this.passwordHash = await bcrypt.hash(this.passwordHash, 10);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function (plainPassword) {
  return await bcrypt.compare(plainPassword, this.passwordHash);
};

module.exports = mongoose.models.User || mongoose.model('User', userSchema);
