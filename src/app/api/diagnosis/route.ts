import { NextRequest, NextResponse } from "next/server";

const IDENTIFICATION_URL = "https://plant.id/api/v3/identification";
const HEALTH_URL = "https://plant.id/api/v3/health_assessment";

const MAX_IMAGES = 5;
const MAX_IMAGE_SIZE = 8 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

type ProviderCall = {
  ok: boolean;
  data?: unknown;
  error?: string;
};

async function callKindwise(
  endpoint: string,
  apiKey: string,
  encodedImages: string[],
  details: string
): Promise<ProviderCall> {
  const url = new URL(endpoint);
  url.searchParams.set("language", "en");
  url.searchParams.set("details", details);

  try {
    const response = await fetch(url.toString(), {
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

    const responseText = await response.text();
    let data: unknown;

    try {
      data = JSON.parse(responseText);
    } catch {
      return {
        ok: false,
        error: "The analysis provider returned an unreadable response.",
      };
    }

    if (!response.ok) {
      console.error("Kindwise request failed:", response.status, data);

      return {
        ok: false,
        error:
          response.status === 402
            ? "The plant analysis account has insufficient credits."
            : "One part of the plant analysis service is temporarily unavailable.",
      };
    }

    return { ok: true, data };
  } catch (error) {
    console.error("Kindwise connection error:", error);

    return {
      ok: false,
      error:
        error instanceof Error && error.name === "TimeoutError"
          ? "The analysis service took too long to respond."
          : "Could not connect to the plant analysis service.",
    };
  }
}

function readObservation(
  formData: FormData,
  key: string,
  maxLength: number
) {
  const value = formData.get(key);

  return typeof value === "string"
    ? value.trim().slice(0, maxLength)
    : "";
}

export async function POST(request: NextRequest) {
  try {
    const kindwiseKey = process.env.KINDWISE_API_KEY;

    if (!kindwiseKey) {
      return NextResponse.json(
        {
          error: "KINDWISE_API_KEY is missing from the server environment.",
        },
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
      const base64 = buffer.toString("base64");

      encodedImages.push(base64);
    }

    const observations = {
      symptoms: readObservation(formData, "symptoms", 2000),
      duration: readObservation(formData, "duration", 100),
      affectedArea: readObservation(formData, "affectedArea", 100),
      watering: readObservation(formData, "watering", 100),
      soil: readObservation(formData, "soil", 100),
      growthStage: readObservation(formData, "growthStage", 100),
    };

    // Accept only a small, valid JSON weather context from the client.
    // Invalid or missing weather never blocks the plant diagnosis.
    let locationWeather: unknown = null;
    const weatherText = readObservation(
      formData,
      "locationWeather",
      6000
    );

    if (weatherText) {
      try {
        const parsedWeather: unknown = JSON.parse(weatherText);
        if (
          parsedWeather &&
          typeof parsedWeather === "object" &&
          !Array.isArray(parsedWeather)
        ) {
          locationWeather = parsedWeather;
        }
      } catch {
        console.warn("Invalid location/weather context was ignored.");
      }
    }

    const [identification, healthAssessment] = await Promise.all([
      callKindwise(
        IDENTIFICATION_URL,
        kindwiseKey,
        encodedImages,
        "common_names,description,taxonomy,rank,gbif_id,inaturalist_id,synonyms,watering,propagation_methods"
      ),
      callKindwise(
        HEALTH_URL,
        kindwiseKey,
        encodedImages,
        "local_name,description,cause"
      ),
    ]);

    if (!identification.ok && !healthAssessment.ok) {
      return NextResponse.json(
        {
          error:
            identification.error ||
            healthAssessment.error ||
            "Plant analysis failed.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      provider: "Kindwise Plant.id",
      imageCount: encodedImages.length,
      identification: identification.ok ? identification.data : null,
      identificationError: identification.error || null,
      healthAssessment: healthAssessment.ok ? healthAssessment.data : null,
      healthAssessmentError: healthAssessment.error || null,
      observations,
      completeness:
        identification.ok && healthAssessment.ok ? "complete" : "partial",
    });
  } catch (error) {
    console.error("PlantMind diagnosis API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error && error.name === "TimeoutError"
            ? "Plant analysis took too long to respond."
            : "An unexpected plant analysis error occurred.",
      },
      { status: 500 }
    );
  }
}
