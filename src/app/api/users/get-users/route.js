import User from "../../../../db/schemas/User";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const queryParams = new URLSearchParams(url.search);

  const pageNumber = queryParams.get("pageNumber");
  const pageSize = queryParams.get("pageSize");

  try {
    await startDB();

    // Calculate pagination options (assuming you have a `users` collection)
    const skip = (pageNumber - 1) * pageSize;
    const limit = parseInt(pageSize);

    const users = await User.find({}).skip(skip).limit(limit);

    const totalCount = await User.countDocuments();
    const hasMore = totalCount > skip + limit;

    // Transform users data to match the required format
    const formattedUsers = users.map((user) => ({
      UserName: user.UserName,
      Role: user.Role,
      Id: user.Id,
      Email: user.Email,
    }));

    return NextResponse.json(
      {
        users: formattedUsers,
        hasMore: hasMore,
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
