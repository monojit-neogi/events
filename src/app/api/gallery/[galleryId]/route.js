import { NextResponse } from 'next/server';
import startDB from "../../../../lib/db";
import Gallery from "../../../../db/schemas/Gallery";

export async function GET(req, { params }) {
  try {
    const { galleryId } = params;
    await startDB();

    // Fetch gallery details including images
    const gallery = await Gallery.findById(galleryId).populate("images").exec();

    if (!gallery) {
      return new NextResponse(
        JSON.stringify({ error: "Gallery not found" }),
        { status: 404 }
      );
    }

    return new NextResponse(
      JSON.stringify({ gallery }),
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return new NextResponse(
      JSON.stringify({ error: "Internal Server Error" }),
      { status: 500 }
    );
  }
}
