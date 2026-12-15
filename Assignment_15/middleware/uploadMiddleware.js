const multer = require("multer");

const ALLOWED_TYPES = ["image/jpeg", "image/png"];
const MAX_FILE_SIZE = 2 * 1024 * 1024;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
  fileFilter: (req, file, callback) => {
    if (!ALLOWED_TYPES.includes(file.mimetype)) {
      const error = new Error("Only JPG, JPEG and PNG images are allowed");
      error.status = 400;
      return callback(error);
    }
    callback(null, true);
  },
});

const uploadProfileImage = (req, res, next) => {
  upload.single("profileImage")(req, res, (error) => {
    if (!error) return next();

    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({ message: "Image must be 2 MB or smaller" });
    }
    res.status(400).json({ message: error.message });
  });
};

module.exports = uploadProfileImage;