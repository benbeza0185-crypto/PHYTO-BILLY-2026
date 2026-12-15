
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function PlantDiagnosisPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  function handleImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setSelectedFile(file);
  }

  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#251b30]">
      <section className="bg-[#241630] px-6 py-16 text-white sm:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/diseases"
            className="text-sm text-[#d7c2a5] transition hover:text-white"
          >
            ← Back to Plant Diseases
          </Link>

          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.3em] text-[#d7c2a5]">
            PHYTO-NET / INTELLIGENT PLANT HEALTH
          </p>

          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
            Plant Disease
            <span className="block text-[#d7c2a5]">
              Diagnosis Centre
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">
            Upload a photograph of an affected plant to begin the
            plant-health assessment process. PHYTO-NET is being
            developed to support image-based disease analysis.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b704f]">
              STEP 01 / IMAGE COLLECTION
            </p>

            <h2 className="mt-4 text-3xl font-semibold">
              Photograph the affected plant
            </h2>

            <p className="mt-4 max-w-xl leading-8 text-[#716879]">
              Take a clear photograph of the affected leaves,
              stems, fruits or other visible plant parts.
            </p>

            <div className="mt-9 overflow-hidden rounded-3xl border-2 border-dashed border-[#c9bdce] bg-white p-5 sm:p-8">
              {preview ? (
                <div>
                  <img
                    src={preview}
                    alt="Selected plant for diagnosis"
                    className="max-h-[420px] w-full rounded-2xl object-contain"
                  />

                  <p className="mt-5 break-all text-sm text-[#716879]">
                    Selected image: {selectedFile?.name}
                  </p>
                </div>
              ) : (
                <div className="flex min-h-[300px] flex-col items-center justify-center text-center">
                  <div className="text-5xl font-light text-[#9b86a9]">
                    +
                  </div>

                  <h3 className="mt-5 text-xl font-semibold">
                    Add a plant photograph
                  </h3>

                  <p className="mt-3 max-w-sm text-sm leading-7 text-[#716879]">
                    Take a new photograph or select an existing
                    image from your device.
                  </p>
                </div>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <label className="cursor-pointer rounded-full bg-[#2a1c37] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#493457]">
                  Open camera
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>

                <label className="cursor-pointer rounded-full border border-[#bcaec5] px-6 py-4 text-sm font-semibold text-[#493457] transition hover:bg-[#eee7f0]">
                  Upload photograph
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-3xl bg-[#2a1c37] p-8 text-white sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d7c2a5]">
              DIAGNOSIS PROCESS
            </p>

            <h2 className="mt-5 text-2xl font-semibold">
              What happens next?
            </h2>

            <div className="mt-9 space-y-7">
              {[
                ["01", "Image assessment", "The submitted plant photograph is prepared for analysis."],
                ["02", "Possible disease identification", "The future AI system will examine visible symptoms and suggest possible diseases."],
                ["03", "Treatment information", "Verified plant-health guidance will be presented for review."],
                ["04", "Treatment reminders", "Users will be able to review and schedule treatment reminders."],
              ].map(([number, title, description]) => (
                <div key={number} className="border-b border-white/15 pb-6 last:border-0">
                  <p className="text-xs tracking-widest text-[#d7c2a5]">
                    {number}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-white/65">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="mt-12 rounded-2xl bg-[#eae3d8] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b704f]">
            ANALYSIS STATUS
          </p>

          <h3 className="mt-3 text-xl font-semibold">
            {selectedFile
              ? "Photograph successfully selected"
              : "Waiting for a plant photograph"}
          </h3>

          <p className="mt-3 text-sm leading-7 text-[#716879]">
            {selectedFile
              ? "Your image is ready. AI disease analysis has not yet been connected."
              : "Select or capture a plant photograph to continue."}
          </p>

          {selectedFile && (
            <button
              onClick={() => setSelectedFile(null)}
              className="mt-5 rounded-full border border-[#bcaec5] px-6 py-3 text-sm font-semibold text-[#493457] transition hover:bg-white"
            >
              Remove photograph
            </button>
          )}
        </div>

        <p className="mt-10 text-sm leading-7 text-[#716879]">
          Important: An image alone cannot always establish a
          plant disease. PHYTO-NET will present possible findings
          for further verification by qualified plant-health
          professionals.
        </p>
      </section>
    </main>
  );
}
