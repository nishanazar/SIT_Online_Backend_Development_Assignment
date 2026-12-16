const transporter = require("../config/mailer");

// Stops a name like "<b>x</b>" from being treated as HTML inside the email
const escapeHtml = (text) => {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

// Reusable function: sends the password reset token by email
const sendResetEmail = async (user, token) => {
  const resetUrl = `${process.env.BASE_URL}/api/auth/reset-password/${token}`;

  await transporter.sendMail({
    from: `"Student Portal Team" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: "Reset your password",
    html: `
      <h2>Hello ${escapeHtml(user.name)},</h2>
      <p>We received a request to reset your password.</p>
      <p>Your reset token is:</p>
      <p style="font-family:monospace;background:#f3f4f6;padding:10px;word-break:break-all;">${token}</p>
      <p>Send a POST request with your new password to:</p>
      <p>${resetUrl}</p>
      <p>This token expires in 15 minutes. If you did not request this, you can ignore this email.</p>
      <p>Regards,<br/>Student Portal Team</p>
    `,
  });
};

module.exports = sendResetEmail;