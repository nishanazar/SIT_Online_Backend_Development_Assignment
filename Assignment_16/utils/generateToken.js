const crypto = require("crypto");

// Lifetime of every token: 15 minutes (in milliseconds)
const TOKEN_LIFETIME = 15 * 60 * 1000;

// Hashes a token with SHA-256. Also used later to check a token from a link.
const hashToken = (token) => {
  return crypto.createHash("sha256").update(token).digest("hex");
};

// Creates a new random token and the values we store in the database
const generateToken = () => {
  const token = crypto.randomBytes(32).toString("hex");

  return {
    token,
    hashedToken: hashToken(token),
    expires: new Date(Date.now() + TOKEN_LIFETIME),
  };
};

module.exports = { generateToken, hashToken };