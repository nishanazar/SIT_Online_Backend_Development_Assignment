const express = require("express");
const protect = require("../middleware/authMiddleware");
const uploadProfileImage = require("../middleware/uploadMiddleware");
const { getProfile, updateProfileImage } = require("../controllers/studentController");

const router = express.Router();

router.get("/profile", protect, getProfile);
router.patch("/profile-image", protect, uploadProfileImage, updateProfileImage);

module.exports = router;