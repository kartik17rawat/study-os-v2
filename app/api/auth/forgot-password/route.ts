import { NextResponse } from "next/server";
import crypto from "crypto";

import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import { sendResetEmail } from "@/lib/email/mailer";

export async function POST(request: Request) {
  try {
    await connectDB();

    const { email } = await request.json();

    const user = await User.findOne({ email });

    // Don't reveal whether the email exists
    if (!user) {
      return NextResponse.json({
        message: "If an account exists, a reset email has been sent.",
      });
    }

    const token = crypto.randomBytes(32).toString("hex");

    user.resetPasswordToken = token;

    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);

    await user.save();

    await sendResetEmail(email, token);

    return NextResponse.json({
      message: "Password reset email sent.",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Something went wrong.",
      },
      {
        status: 500,
      }
    );
  }
}
