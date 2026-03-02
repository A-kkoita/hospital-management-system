// routes/authRoutes.js
const router = require("express").Router();
const authController = require("../controllers/authController");

// Correct: pass function reference, do NOT call it with ()
router.post("/login", authController.login);

module.exports = router;