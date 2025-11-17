import startDB from "../../../../lib/db";
import Gallery from "../../../../db/schemas/Gallery";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await startDB();
    const url = new URL(req.url);
    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = 8;
    const skip = (page - 1) * limit;

    const [totalCount, galleries] = await Promise.all([
      Gallery.countDocuments(),
      Gallery.find({}, '_id title coverImage')
        .skip(skip)
        .limit(limit)
        .sort({ _id: -1 }) // Sort by _id in descending order to get latest entries
        .lean()
        .exec()
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return NextResponse.json({
      galleries,
      totalPages,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { result: "Internal Server Error", success: false },
      { status: 500 }
    );
  }
}
