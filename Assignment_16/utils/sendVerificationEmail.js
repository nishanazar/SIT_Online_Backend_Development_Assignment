const transporter = require("../config/mailer");

// Stops a name like "<b>x</b>" from being treated as HTML inside the email
const escapeHtml = (text) => {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

// Reusable function: sends the verification email with a clickable link
const sendVerificationEmail = async (user, token) => {
  const link = `${process.env.BASE_URL}/api/auth/verify/${token}`;

  await transporter.sendMail({
    from: `"Student Portal Team" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: "Verify your email address",
    html: `
      <h2>Hello ${escapeHtml(user.name)},</h2>
      <p>Thank you for registering. Please verify your email address by clicking the button below.</p>
      <p>
        <a href="${link}" style="background:#2563eb;color:#ffffff;padding:10px 18px;text-decoration:none;border-radius:6px;">
          Verify my email
        </a>
      </p>
      <p>If the button does not work, copy this link into your browser:</p>
      <p>${link}</p>
      <p>This link expires in 15 minutes.</p>
      <p>Regards,<br/>Student Portal Team</p>
    `,
  });
};

module.exports = sendVerificationEmail;