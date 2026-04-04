import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDatafromToken = (request: NextRequest) => {
  try {
    const encodedToken = request.cookies.get("token")?.value;

    if (!encodedToken) {
      throw new Error("No token found in cookies");
    }
    const decodedToken: any = jwt.verify(
      encodedToken,
      process.env.TOKEN_SECRET!,
    );
    return decodedToken.id;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
