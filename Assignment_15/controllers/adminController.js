const mongoose = require("mongoose");
const Student = require("../models/Student");

const getStudents = async (req, res) => {
  try {
    const students = await Student.find({ role: "student" });
    res.status(200).json({ count: students.length, students });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }

    const student = await Student.findOneAndDelete({ _id: id, role: "student" });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { getStudents, deleteStudent };