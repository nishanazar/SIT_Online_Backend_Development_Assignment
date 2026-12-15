const express = require("express");
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");
const { getStudents, deleteStudent } = require("../controllers/adminController");

const router = express.Router();

router.use(protect, adminOnly);
router.get("/students", getStudents);
router.delete("/students/:id", deleteStudent);

module.exports = router;