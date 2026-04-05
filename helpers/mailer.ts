import nodemailer from "nodemailer";
import User from "@/models/userModel";
import bycryptjs from "bcryptjs";

type EmailType = "VERIFY" | "RESET";

type SendEmailInput = {
  email: string;
  emailType: EmailType;
  userId: string | { toString: () => string };
};

export const sendEmail = async ({ email, emailType, userId }: SendEmailInput) => {
  try {
    const hashedToken = await bycryptjs.hash(userId.toString(), 10);
    const emailPath = emailType === "VERIFY" ? "verifymail" : "resetpassword";

    if (emailType === "VERIFY") {
      await User.findByIdAndUpdate(userId, {
        verifyToken: hashedToken,
        verifyTokenExpiry: Date.now() + 3600000,
      });
    } else if (emailType === "RESET") {
      await User.findByIdAndUpdate(userId, {
        forgotPasswordToken: hashedToken,
        forgotPasswordTokenExpiry: Date.now() + 3600000,
      });
    } else {
      throw new Error("Email type is not supported");
    }

    const transport = nodemailer.createTransport({
      host: "sandbox.smtp.mailtrap.io",
      port: 2525,
      auth: {
        user: process.env.MAILTRAP_USER,
        pass: process.env.MAILTRAP_PASSWORD,
      },
    });

    const mailOptions = {
      from: "munmun.gorai@gkcem.ac.in",
      to: email,
      subject:
        emailType === "VERIFY" ? "Verify your email" : "Reset your password",
      html: `<p>Click <a href="${process.env.DOMAIN}/${emailPath}?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}
      or copy and paste the following link in your browser: ${process.env.DOMAIN}/${emailPath}?token=${hashedToken}
      </p>`,
    };

    const mailResponse = await transport.sendMail(mailOptions);
    return mailResponse;
  } catch (error: unknown) {
    throw new Error(
      error instanceof Error ? error.message : "Failed to send email",
    );
  }
};
