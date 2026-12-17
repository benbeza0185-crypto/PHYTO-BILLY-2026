"use client";

import { useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type Identification = {
  success: boolean;
  engine?: string;
  candidate_count?: number;
  candidates?: {
    common_name?: string;
    scientific_name?: string;
    similarity?: number;
    similarity_note?: string;
  }[];
  botanical_evidence?: {
    scientific_name?: string;
    canonicalName?: string;
    rank?: string;
    family?: string;
    kingdom?: string;
    matchType?: string;
  }[];
  interpretation?: string;
  limitations?: string[];
  detail?: string;
};

const API_URL = process.env.NEXT_PUBLIC_PHYTO_AI_API_URL?.replace(/\/$/, "");

export default function PhytoAIPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to PHYTO AI. I can help you explore botanical science, understand plants, and analyze plant photographs. What would you like to discover?",
    },
  ]);

  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [result, setResult] = useState<Identification | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");

  const fileInput = useRef<HTMLInputElement>(null);

  async function sendMessage() {
    const message = question.trim();

    if (!message || loading) return;

    if (!API_URL) {
      setError(
        "The PHYTO AI backend has not been connected yet. The website page is ready, but the AI server address must be configured."
      );
      return;
    }

    setError("");
    setMessages((old) => [
      ...old,
      { role: "user", content: message },
    ]);
    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          language: "English",
          detail: "detailed",
          context: "The user is using PHYTO-NET Botanical Intelligence.",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "The AI request failed.");
      }

      setMessages((old) => [
        ...old,
        {
          role: "assistant",
          content: data.response || "The AI returned no answer.",
        },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not connect to PHYTO AI."
      );
    } finally {
      setLoading(false);
    }
  }

  function chooseImage(file?: File) {
    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Choose a JPEG, PNG or WebP photograph.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setError("The image must be smaller than 10 MB.");
      return;
    }

    setError("");
    setResult(null);
    setSelectedImage(file);

    setPreview(URL.createObjectURL(file));
  }

  async function identifyPlant() {
    if (!selectedImage || imageLoading) return;

    if (!API_URL) {
      setError(
        "The PHYTO AI backend has not been connected yet. Configure its public server address before identifying plants."
      );
      return;
    }

    setError("");
    setResult(null);
    setImageLoading(true);

    try {
      const form = new FormData();
      form.append("image", selectedImage);
      form.append(
        "question",
        "Analyze this plant photograph. Explain the leading visual candidates, their scientific classification, compare the evidence, and clearly state uncertainty."
      );
      form.append("language", "English");
      form.append("detail", "detailed");

      const response = await fetch(`${API_URL}/identify`, {
        method: "POST",
        body: form,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Plant identification failed.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not identify the plant."
      );
    } finally {
      setImageLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#fffaf1] px-4 py-8 text-[#302044] md:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl border border-purple-200 bg-[#19082f] p-7 text-white shadow-xl md:p-12">
          <p className="text-xs font-bold tracking-[0.3em] text-purple-300">
            PHYTO-NET BOTANICAL INTELLIGENCE
          </p>

          <h1 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
            PHYTO AI
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-purple-100 md:text-base">
            Discover plant intelligence through scientific knowledge,
            image recognition and botanical research.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {["OPENROUTER", "GROQ", "GBIF TAXONOMY"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-purple-400/40 bg-purple-400/10 px-4 py-2 text-xs font-bold tracking-wider text-purple-100"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-2">
          <section className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-black tracking-[0.2em] text-purple-600">
              IMAGE INTELLIGENCE
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Analyze a plant photograph
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#897b94]">
              Plant photograph recognition is being prepared for a separate
              BioCLIP 2 model host. AI chat is available first; image analysis
              will be enabled after that model is deployed.
            </p>

            <input
              ref={fileInput}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(event) => chooseImage(event.target.files?.[0])}
            />

            <button
              type="button"
              onClick={() => fileInput.current?.click()}
              className="mt-6 flex min-h-40 w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-purple-300 bg-purple-50 p-5 text-center transition hover:border-purple-600 hover:bg-purple-100"
            >
              <span className="text-lg font-bold text-purple-800">
                {selectedImage ? "Choose another photograph" : "Select plant photograph"}
              </span>
              <span className="mt-2 text-xs text-purple-600">
                JPEG, PNG or WebP · Maximum 10 MB
              </span>
            </button>

            {preview && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-purple-100">
                <img
                  src={preview}
                  alt="Selected plant photograph"
                  className="max-h-80 w-full object-contain"
                />
                <p className="border-t border-purple-100 p-3 text-xs text-[#897b94]">
                  {selectedImage?.name}
                </p>
              </div>
            )}

            <button
              type="button"
              disabled={!selectedImage || imageLoading}
              onClick={identifyPlant}
              className="mt-5 w-full rounded-xl bg-purple-700 px-5 py-4 text-sm font-bold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {imageLoading ? "Analyzing photograph..." : "Analyze with PHYTO AI"}
            </button>

            {result && (
              <div className="mt-7 space-y-5">
                <div>
                  <h3 className="text-lg font-black">Recognition candidates</h3>
                  <p className="mt-1 text-xs text-[#897b94]">
                    Visual similarity rankings, not confirmed identifications.
                  </p>
                </div>

                {result.candidates?.map((candidate, index) => (
                  <div
                    key={`${candidate.scientific_name}-${index}`}
                    className="rounded-xl border border-purple-100 bg-purple-50 p-4"
                  >
                    <p className="text-xs font-bold text-purple-600">
                      CANDIDATE {index + 1}
                    </p>
                    <p className="mt-1 font-bold">
                      {candidate.common_name || "Unknown common name"}
                    </p>
                    <p className="mt-1 text-sm italic text-[#897b94]">
                      {candidate.scientific_name}
                    </p>
                    {typeof candidate.similarity === "number" && (
                      <p className="mt-2 text-xs text-purple-700">
                        Similarity score: {candidate.similarity.toFixed(4)}
                      </p>
                    )}
                  </div>
                ))}

                {result.interpretation && (
                  <div>
                    <h3 className="text-lg font-black">Scientific interpretation</h3>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-7">
                      {result.interpretation}
                    </p>
                  </div>
                )}

                {result.botanical_evidence && (
                  <div>
                    <h3 className="text-lg font-black">Botanical evidence</h3>
                    {result.botanical_evidence.map((item, index) => (
                      <div key={index} className="mt-3 rounded-xl bg-[#fffaf1] p-4 text-sm">
                        <p className="font-bold">
                          {item.canonicalName || item.scientific_name || "Taxonomy record"}
                        </p>
                        <p className="mt-1 text-[#897b94]">
                          {[item.rank, item.family, item.kingdom]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {result.limitations && (
                  <div className="rounded-xl border border-purple-100 p-4">
                    <h3 className="font-bold">Important limitations</h3>
                    {result.limitations.map((item, index) => (
                      <p key={index} className="mt-2 text-sm leading-6 text-[#897b94]">
                        {item}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          <section className="flex min-h-[560px] flex-col rounded-3xl border border-purple-100 bg-white p-6 shadow-sm md:p-8">
            <p className="text-xs font-black tracking-[0.2em] text-purple-600">
              BOTANICAL AI ASSISTANT
            </p>

            <h2 className="mt-3 text-2xl font-black">
              Ask PHYTO AI
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#897b94]">
              Explore plant science, taxonomy, biodiversity and botanical
              research through conversation.
            </p>

            <div className="mt-6 flex-1 space-y-4 overflow-y-auto rounded-2xl bg-[#faf7ff] p-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[95%] whitespace-pre-wrap rounded-2xl p-4 text-sm leading-7 ${
                    message.role === "user"
                      ? "ml-auto bg-purple-700 text-white"
                      : "mr-auto border border-purple-100 bg-white text-[#302044]"
                  }`}
                >
                  {message.content}
                </div>
              ))}

              {loading && (
                <p className="text-sm font-semibold text-purple-700">
                  PHYTO AI is preparing a response...
                </p>
              )}
            </div>

            <form
              className="mt-5"
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <textarea
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                placeholder="Ask a botanical question..."
                rows={3}
                maxLength={12000}
                className="w-full resize-y rounded-xl border border-purple-200 bg-white p-4 text-sm outline-none transition focus:border-purple-600 focus:ring-2 focus:ring-purple-100"
              />

              <button
                type="submit"
                disabled={!question.trim() || loading}
                className="mt-3 w-full rounded-xl bg-[#19082f] px-5 py-4 text-sm font-bold text-white transition hover:bg-purple-900 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Thinking..." : "Send to PHYTO AI"}
              </button>
            </form>
          </section>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-purple-200 bg-purple-50 p-5 text-sm leading-6 text-purple-900">
            <strong>Connection notice:</strong> {error}
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-6 text-[#897b94]">
          PHYTO-NET · BORN IN RWANDA. BUILT FOR THE WORLD.
          <br />
          AI-generated botanical information should be checked against
          reliable scientific sources.
        </p>
      </div>
    </div>
  );
}
