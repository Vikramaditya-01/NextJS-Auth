import { connectToDatabase } from "@/db/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { sendEmail } from "@/helpers/mailer";

connectToDatabase();

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json();
        const { email } = reqBody;

        if (!email) {
            return NextResponse.json({ message: "Email is required" }, { status: 400 });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json(
                { message: "User does not exist" },
                { status: 404 },
            );
        }

        await sendEmail({
            email,
            emailType: "RESET",
            userId: user._id,
        });

        return NextResponse.json(
            {
                message: "Password reset email sent successfully",
                success: true,
            },
            { status: 200 },
        );
    } catch (error: unknown) {
        const message =
            error instanceof Error ? error.message : "Failed to send reset email";
        return NextResponse.json({ message }, { status: 500 });
    }
}










