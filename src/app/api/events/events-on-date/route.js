import Event from "../../../../db/schemas/Event";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const url = new URL(req.url);
    const date = url.searchParams.get("date"); // Use url.searchParams

    await startDB();

    const events = await Event.find({ EventDate: date });

    return NextResponse.json(
      {
        events: events,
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
