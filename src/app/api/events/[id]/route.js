import Event from "../../../../db/schemas/Event";
import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";

export async function GET(req,{ params }) {
  try {

    await startDB();

    const event = await Event.findOne({EventId: params.id});
   
    return NextResponse.json(
      {
        event: event,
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
