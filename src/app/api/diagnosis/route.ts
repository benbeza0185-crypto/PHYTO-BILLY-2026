
import { NextRequest, NextResponse } from "next/server";


const API_URL = "https://plant.id/api/v3/health_assessment";

const MAX_IMAGES = 5;
const MAX_IMAGE_SIZE = 8 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.KINDWISE_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "KINDWISE_API_KEY is missing from the server environment." },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const images = formData.getAll("images");

    if (images.length < 1 || images.length > MAX_IMAGES) {
      return NextResponse.json(
        { error: "Please submit between 1 and 5 images." },
        { status: 400 }
      );
    }

    const encodedImages: string[] = [];

    for (const image of images) {
      if (!(image instanceof File)) {
        return NextResponse.json(
          { error: "Invalid image upload." },
          { status: 400 }
        );
      }

      if (!ALLOWED_TYPES.includes(image.type)) {
        return NextResponse.json(
          { error: "Only JPEG, PNG and WebP images are supported." },
          { status: 400 }
        );
      }

      if (image.size === 0 || image.size > MAX_IMAGE_SIZE) {
        return NextResponse.json(
          { error: "Each image must be non-empty and smaller than 8 MB." },
          { status: 400 }
        );
      }

      const buffer = Buffer.from(await image.arrayBuffer());
      encodedImages.push(buffer.toString("base64"));
    }

    const url = new URL(API_URL);

    url.searchParams.set("language", "en");
    url.searchParams.set(
      "details",
      "local_name,description,treatment,cause"
    );

    const providerResponse = await fetch(url.toString(), {
      method: "POST",
      headers: {
        "Api-Key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        images: encodedImages,
        similar_images: true,
      }),
      signal: AbortSignal.timeout(60000),
    });

    const responseText = await providerResponse.text();

    let providerData: unknown;

    try {
      providerData = JSON.parse(responseText);
    } catch {
      return NextResponse.json(
        { error: "The diagnosis provider returned an invalid response." },
        { status: 502 }
      );
    }

    if (!providerResponse.ok) {
      console.error("Kindwise provider error:", providerData);

      return NextResponse.json(
        { error: "The plant diagnosis provider rejected the request." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: "Kindwise Plant.id",
      imageCount: encodedImages.length,
      result: providerData,
    });
  } catch (error) {
    console.error("Diagnosis API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error && error.name === "TimeoutError"
            ? "The diagnosis service took too long to respond."
            : "An unexpected diagnosis error occurred.",
      },
      { status: 500 }
    );
  }
}
