import startDB from "../../../../lib/db";
import { v4 as uuidv4 } from "uuid";
import { NextResponse } from "next/server";
import Event from "../../../../db/schemas/Event";

export async function POST(req) {
  try {
    const body = await req.json();
    await startDB();

    const eventObject = {
      EventId: uuidv4(),
      EventName: body.EventName,
      Description: body.Description,
      ImageUrl: body.ImageUrl,
      EventDate: body.EventDate,
    };

    const event = await Event.create({ ...eventObject });
    return NextResponse.json(
      {
        eventId: event.EventId,
        eventName: event.EventName,
        description: event.Description,
        imageUrl: event.ImageUrl,
        eventDate: event.EventDate,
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
