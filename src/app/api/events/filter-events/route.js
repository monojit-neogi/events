import Event from "../../../../db/schemas/Event";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const queryParams = new URLSearchParams(url.search);

  const fromDate = queryParams.get("fromDate");
  const toDate = queryParams.get("toDate");
  const pageNumber = queryParams.get("pageNumber");
  const pageSize = queryParams.get("pageSize");

  try {
    await startDB();
    const filter = {
      EventDate: {
        $gte: fromDate,
        $lte: toDate,
      },
    };

    // Calculate pagination options (assuming you have a `events` collection)
    const skip = (pageNumber - 1) * pageSize;
    const limit = pageSize;

    const events = await Event.find(filter)
      .sort({ EventDate: 1 }) // Sort by EventDate in Ascending order
      .skip(skip)
      .limit(parseInt(limit));

    const totalCount = await Event.countDocuments(filter);
    const hasMore = totalCount > skip + limit;
    return NextResponse.json(
      {
        events: events,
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
