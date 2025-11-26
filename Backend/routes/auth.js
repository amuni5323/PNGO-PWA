// // Backend/routes/auth.js
// const express = require('express');
// const router = express.Router();
// const authController = require('../controllers/authController');

// // POST /api/auth/register
// router.post('/register', authController.register);

// // POST /api/auth/login
// router.post('/login', authController.login);

// module.exports = router;

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;
