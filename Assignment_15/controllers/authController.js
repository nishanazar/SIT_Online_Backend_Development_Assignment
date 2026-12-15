const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const Student = require("../models/Student");
const uploadImage = require("../utils/uploadImage");
const sendWelcomeEmail = require("../utils/sendWelcomeEmail");

// How many times bcrypt repeats its hashing work (higher = safer but slower)
const SALT_ROUNDS = 10;

// POST /api/auth/register
const register = async (req, res) => {
  try {
    // Take only these four fields. "role" is never read from the request,
    // so nobody can make themselves an admin.
    const { name, email, password, course } = req.body;

    // Stop if this email is already registered
    const existingStudent = await Student.findOne({ email });
    if (existingStudent) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    // Turn the password into a hash before saving
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    // Upload the picture to Cloudinary only if one was sent
    const profileImage = req.file ? await uploadImage(req.file.buffer) : "";

    // Save the new student in MongoDB (role defaults to "student")
    const student = await Student.create({
      name,
      email,
      password: hashedPassword,
      course,
      profileImage,
    });

    // Send the welcome email without making the user wait.
    // If it fails, we only log the reason; registration still succeeds.
    sendWelcomeEmail(student).catch((error) => {
      console.error("Welcome email failed:", error.message);
    });

    // Send back safe fields only (never the password)
    res.status(201).json({
      message: "Registration successful",
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
        course: student.course,
        role: student.role,
        profileImage: student.profileImage,
      },
    });
  } catch (error) {
    // 11000 = duplicate email error from MongoDB
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    // Cloudinary rejected the file as an invalid image
    if (error.http_code === 400) {
      return res.status(400).json({ message: "Invalid image file" });
    }
    console.error("Registration error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // The password is hidden by default, so we ask for it with select("+password")
    const student = await Student.findOne({ email }).select("+password");

    // Compare the typed password with the saved hash
    const isMatch = student && (await bcrypt.compare(password, student.password));

    // One message for both cases, so nobody can tell which emails exist
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Create a token that stores the student's id and expires in 15 minutes
    const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { register, login };