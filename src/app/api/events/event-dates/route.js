import Event from "../../../../db/schemas/Event";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    await startDB();

    const events = await Event.find({});
    const event_dates = events.map((event) => event.EventDate);

    return NextResponse.json(
      {
        event_dates: event_dates,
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
