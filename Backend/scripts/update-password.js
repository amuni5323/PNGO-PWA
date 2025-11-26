// scripts/update-password.js
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/admin'); // adjust path if needed

const email = process.argv[2];
const newPassword = process.argv[3];

if (!email || !newPassword) {
  console.log('Usage: node update-password.js <email> <newPassword>');
  process.exit(1);
}

async function updatePassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      // no need for deprecated options
    });

    const admin = await User.findOne({ email });
    if (!admin) {
      console.log(`No admin found with that email: ${email}`);
      process.exit(1);
    }

    const hash = await bcrypt.hash(newPassword, 10);
    admin.passwordHash = hash;
    await admin.save();

    console.log(`Password updated successfully for ${email}`);
    process.exit(0);
  } catch (err) {
    console.error('Error updating password:', err);
    process.exit(1);
  }
}

updatePassword();
