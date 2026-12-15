const uploadImage = require("../utils/uploadImage");

const formatStudent = (student) => ({
  id: student._id,
  name: student.name,
  email: student.email,
  course: student.course,
  role: student.role,
  profileImage: student.profileImage,
});

const getProfile = (req, res) => {
  res.status(200).json({ student: formatStudent(req.student) });
};

const updateProfileImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Please select an image" });
    }

    req.student.profileImage = await uploadImage(req.file.buffer);
    await req.student.save();

    res.status(200).json({ student: formatStudent(req.student) });
  } catch (error) {
    console.error("Image update error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { getProfile, updateProfileImage };