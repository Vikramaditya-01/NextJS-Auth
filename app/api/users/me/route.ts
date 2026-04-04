import { getDatafromToken } from "@/helpers/getDataFromToken";
import { NextRequest, NextResponse } from "next/server";

import User from "@/models/userModel";
import { connectToDatabase } from "@/db/dbConfig";

connectToDatabase();

export async function GET(request: NextRequest) {
  try {
    const userId = await getDatafromToken(request);
    const user = await User.findOne({ _id: userId }).select("-password");
    return NextResponse.json({
      message: "User data retrieved successfully",
      data: user,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
