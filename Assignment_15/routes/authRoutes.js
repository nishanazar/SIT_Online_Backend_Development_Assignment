const express = require("express");


const uploadProfileImage = require("../middleware/uploadMiddleware");

const { register, login } = require("../controllers/authController");
const { registerRules, loginRules, validate } = require("../middleware/validationMiddleware");
const loginLimiter = require("../middleware/rateLimitMiddleware");
const router = express.Router();

router.post("/register", uploadProfileImage, registerRules, validate, register);
router.post("/login", loginLimiter, loginRules, validate, login);

module.exports = router;