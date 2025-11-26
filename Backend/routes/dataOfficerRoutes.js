const express = require("express");
const router = express.Router();
const dataOfficerController = require("../controllers/dataOfficerController");

router.post("/register", dataOfficerController.register);
router.post("/login", dataOfficerController.login);

module.exports = router;
