import User from "../../../../db/schemas/User";
import startDB from "../../../../lib/db";
import { v4 as uuidv4 } from "uuid";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    await startDB();

    const findUser = await User.findOne({ Email: body.Email });
    if (!findUser) {
      return NextResponse.json(
        { result: "User Not Find", success: false },
        { status: 404 }
      );
    }
    const passwordMatch = await findUser.comparePassword(body.Password);
    if (!passwordMatch) {
      return NextResponse.json(
        { result: "Password Not Match", success: false },
        { status: 404 }
      );
    } else {
      return NextResponse.json(
        {
          userId: findUser.Id,
          token: findUser.Id,
          email: findUser.Email,
          role: findUser.Role,
        },
        { status: 200 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { result: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
