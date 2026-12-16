const bcrypt = require("bcrypt");
const User = require("../models/User");
const uploadImage = require("../utils/uploadImage");
const { generateToken, hashToken } = require("../utils/generateToken");
const sendResetEmail = require("../utils/sendResetEmail");

const jwt = require("jsonwebtoken");

// How many times bcrypt repeats its hashing work (higher = safer but slower)
const SALT_ROUNDS = 10;

// POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // The profile image is required in this assignment
    if (!req.file) {
      return res.status(400).json({ message: "Profile image is required" });
    }

    // Stop if this email is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // Hash the password and upload the picture to Cloudinary
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const profileImage = await uploadImage(req.file.buffer);

    // Save the user (isVerified is false by default)
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      profileImage,
    });

    // Send back safe fields only (never the password)
    res.status(201).json({
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    // 11000 = duplicate email error from MongoDB
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    // Cloudinary rejected the file as an invalid image
    if (error.http_code === 400) {
      return res.status(400).json({ message: "Invalid image file" });
    }
    console.error("Registration error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// GET /api/auth/verify/:token
const verifyEmail = async (req, res) => {
     try {
    // Hash the token from the link so we can compare it with the saved hash
    const hashedToken = hashToken(req.params.token);

    // Find the user, mark them verified and clear the token fields in one step.
    // The expiry check makes sure the link is still within its 15 minutes.
    const user = await User.findOneAndUpdate(
      {
        verificationToken: hashedToken,
        verificationTokenExpires: { $gt: new Date() },
      },
      {
        $set: { isVerified: true },
        $unset: { verificationToken: "", verificationTokenExpires: "" },
      }
    );

    // Nothing matched: the token is wrong, expired or was already used
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    console.error("Verification error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // The password is hidden by default, so we ask for it with select("+password")
    const user = await User.findOne({ email }).select("+password");

    // Compare the typed password with the saved hash
    const isMatch = user && (await bcrypt.compare(password, user.password));

    // One message for both cases, so nobody can tell which emails exist
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Correct password, but the email link was never clicked
    if (!user.isVerified) {
      return res.status(403).json({ message: "Email not verified" });
    }

    // Create a token that stores the user's id and expires in 15 minutes
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "15m",
    });

    res.status(200).json({ message: "Login successful", token });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

// POST /api/auth/forgot-password
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // The same reply is sent whether the email exists or not
    const genericReply = {
      message: "If this email is registered, a reset token has been sent",
    };

    // Create the token: the real one goes in the email,
    // only its hash and expiry time are saved in the database
    const { token, hashedToken, expires } = generateToken();

    // Save the hash only if a user with this email exists
    const user = await User.findOneAndUpdate(
      { email },
      { $set: { resetPasswordToken: hashedToken, resetPasswordExpires: expires } }
    );

    // Send the email in the background so the reply time is the same either way
    if (user) {
      sendResetEmail(user, token).catch((error) => {
        console.error("Reset email failed:", error.message);
      });
    }

    res.status(200).json(genericReply);
  } catch (error) {
    console.error("Forgot password error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};
// POST /api/auth/reset-password/:token
const resetPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    // Hash the token from the URL so we can compare it with the saved hash
    const hashedToken = hashToken(req.params.token);

    // Hash the new password before saving it
    const hashedPassword = await bcrypt.hash(newPassword, SALT_ROUNDS);

    // Find the user, change the password and clear the reset fields in one step.
    // The expiry check makes sure the token is still within its 15 minutes.
    const user = await User.findOneAndUpdate(
      {
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: new Date() },
      },
      {
        $set: { password: hashedPassword },
        $unset: { resetPasswordToken: "", resetPasswordExpires: "" },
      }
    );

    // Nothing matched: the token is wrong, expired or was already used
    if (!user) {
      return res.status(400).json({ message: "Invalid or expired token" });
    }

    res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    console.error("Reset password error:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
};

module.exports = { register, verifyEmail, login, forgotPassword, resetPassword };