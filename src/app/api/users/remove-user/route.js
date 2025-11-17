import User from "../../../../db/schemas/User";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function DELETE(req) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get("id"); // Use url.searchParams

    await startDB();

    // Find the user by userId and delete it
    const deletedUser = await User.findOneAndDelete({ Id: userId });

    if (!deletedUser) {
      return NextResponse.json(
        { result: "User not found", success: false },
        { status: 404 }
      );
    }

    const users = await User.find({});

    return NextResponse.json(
      {
        message: "User removed successfully",
        users: users,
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
