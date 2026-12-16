const { body, validationResult } = require("express-validator");

// Rules for registration
const registerRules = [
  body("name")
    .isString().bail()
    .trim()
    .isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
  body("email")
    .isString().bail()
    .trim()
    .isEmail().withMessage("A valid email is required")
    .toLowerCase(),
  body("password")
    .isString().bail()
    .isLength({ min: 8, max: 72 }).withMessage("Password must be 8 to 72 characters"),
];

// Rules for login
const loginRules = [
  body("email").isString().bail().trim().isEmail().withMessage("A valid email is required").toLowerCase(),
  body("password").isString().bail().notEmpty().withMessage("Password is required"),
];

// Rules for forgot password
const forgotPasswordRules = [
  body("email").isString().bail().trim().isEmail().withMessage("A valid email is required").toLowerCase(),
];
// Rules for reset password
const resetPasswordRules = [
  body("newPassword")
    .isString().withMessage("New password is required").bail()
    .isLength({ min: 8, max: 72 }).withMessage("New password must be 8 to 72 characters"),
];
// Collects the errors from the rules above and stops the request if there are any
const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array().map((error) => ({
        field: error.path,
        message: error.msg,
      })),
    });
  }

  next();
};

module.exports = { registerRules,
  loginRules,
  forgotPasswordRules,
  resetPasswordRules,
  validate,};