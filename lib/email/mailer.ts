import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendResetEmail(
  email: string,
  token: string
) {
  const url = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password/${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Study OS Password Reset",
    html: `
      <h2>Reset Password</h2>

      <p>Click the link below to reset your password.</p>

      <a href="${url}">
        ${url}
      </a>

      <p>This link expires in 15 minutes.</p>
    `,
  });
}
