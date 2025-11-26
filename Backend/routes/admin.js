const express = require('express');
const router = express.Router();

// define admin backend endpoints here (pure Node)
router.get('/dashboard', (req, res) => res.json({ ok: true }));

module.exports = router;
