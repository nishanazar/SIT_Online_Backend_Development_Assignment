const transporter = require("../config/mailer");

// Reusable function: sends the welcome email to one student
const sendWelcomeEmail = async (student) => {
  const info = await transporter.sendMail({
    from: `"Student Portal Team" <${process.env.EMAIL_USER}>`,
    to: student.email,
    subject: "Welcome to Student Portal",
    text: `Hello ${student.name},

Your account has been created successfully.
Course: ${student.course}

Regards,
Student Portal Team`,
  });

  // Shows who accepted the email and who rejected it
  console.log("Email accepted by:", info.accepted, "| rejected:", info.rejected);
};

module.exports = sendWelcomeEmail;