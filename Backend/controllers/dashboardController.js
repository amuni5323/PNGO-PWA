// Backend/controllers/dashboardController.js
const mongoose = require('mongoose');
const User = require('../models/User'); // canonical user model

// Use existing compiled models if present, otherwise define minimal schemas
const Loss = mongoose.models.Loss || mongoose.model(
  'Loss',
  new mongoose.Schema({
    amount: { type: Number, default: 0 },
    // add other fields if your losses collection uses them
  }, { collection: 'losses' })
);

const Incident = mongoose.models.Incident || mongoose.model(
  'Incident',
  new mongoose.Schema({
    type: { type: String },
    // add other fields if needed
  }, { collection: 'incidents' })
);

// Queries - adapt if your schema differs
const getMaterialLossesFromDB = async () => {
  const total = await Loss.aggregate([
    { $match: { amount: { $exists: true } } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  return total[0]?.total || 0;
};

const getHumanLossesFromDB = async () => {
  // counts users — change filter if you want only victims vs all users
  return await User.countDocuments();
};

const getPercentFor = async (typeName) => {
  const totalOfType = await Incident.countDocuments({ type: typeName });
  const all = await Incident.countDocuments();
  return all ? Math.round((totalOfType / all) * 100) : 0;
};

// Handler exported
exports.getStats = async (req, res) => {
  try {
    const stats = {
      materialUsers: await getMaterialLossesFromDB(),
      humanUsers: await getHumanLossesFromDB(),
      incidentTypes: {
        infrastructureDamage: await getPercentFor('Infrastructure Damage'),
        supplyChainDestruction: await getPercentFor('Supply Chain Destruction'),
        medicalEmergency: await getPercentFor('Medical Emergency')
      }
    };
    return res.json(stats);
  } catch (err) {
    console.error('dashboardController.getStats error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
};
