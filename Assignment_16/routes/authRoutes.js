const express = require("express");
const uploadProfileImage = require("../middleware/uploadMiddleware");
const {
  registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
  validate,
} = require("../middleware/validationMiddleware");
const {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", uploadProfileImage, registerRules, validate, register);
router.get("/verify/:token", verifyEmail);
router.post("/login", loginRules, validate, login);
router.post("/forgot-password", forgotPasswordRules, validate, forgotPassword);
router.post("/reset-password/:token", resetPasswordRules, validate, resetPassword);

module.exports = router;