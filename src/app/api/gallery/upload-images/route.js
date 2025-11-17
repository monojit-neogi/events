import startDB from "../../../../lib/db";
import { NextResponse } from "next/server";
import Gallery from "../../../../db/schemas/Gallery";

export async function POST(req) {
  try {
    const body = await req.json();
    await startDB();

    const galleryObject = {
      title: body.title,
      images: body.images,
      coverImage: body.coverImage, // Save cover image URL
    };

    const gallery = await Gallery.create({ ...galleryObject });

    return NextResponse.json(
      {
        galleryId: gallery._id,
        title: gallery.title,
        images: gallery.images,
        coverImage: gallery.coverImage,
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
