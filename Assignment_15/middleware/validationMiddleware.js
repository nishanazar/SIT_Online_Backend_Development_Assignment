const { body, validationResult } = require("express-validator");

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
  body("course")
    .isString().bail()
    .trim()
    .notEmpty().withMessage("Course is required"),
];

const loginRules = [
  body("email").isString().bail().trim().isEmail().withMessage("A valid email is required").toLowerCase(),
  body("password").isString().bail().notEmpty().withMessage("Password is required"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array().map((error) => ({
      field: error.path,
      message: error.msg,
    })) });
  }

  next();
};

module.exports = { registerRules, validate,loginRules };