import User from "../../../../db/schemas/User";
import startDB from "../../../../lib/db";
import { v4 as uuidv4 } from "uuid";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    await startDB();

    const userObject = {
      Id: uuidv4(),
      UserName: body.Email,
      Password: body.Password,
      Email: body.Email,
    };

    const oldUser = await User.findOne({ Email: body.Email });
    if (oldUser) {
      return NextResponse.json(
        {
          error: "An account with the same email already exist! ",
        },
        { status: 500 }
      );
    }

    const user = await User.create({ ...userObject });
    return NextResponse.json(
      {
        token: user.Id,
        email: user.Email,
        role: user.Role,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { result: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
