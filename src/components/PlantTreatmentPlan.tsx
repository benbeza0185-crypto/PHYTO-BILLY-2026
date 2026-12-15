"use client";

import { useState } from "react";

type Props = {
  plantName?: string;
  diseaseName?: string;
  description?: string;
  cause?: string;
  treatment?: unknown;
};

function extractText(value: unknown): string {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(extractText).filter(Boolean).join("\n\n");

  if (typeof value === "object") {
    const item = value as Record<string, unknown>;
    return ["name", "title", "local_name", "description", "text", "value"]
      .map((key) => item[key])
      .filter((v): v is string => typeof v === "string")
      .join("\n\n");
  }

  return "";
}

export default function PlantTreatmentPlan({
  plantName,
  diseaseName,
  description,
  cause,
  treatment,
}: Props) {
  const [verified, setVerified] = useState(false);
  const [productName, setProductName] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [reviewDate, setReviewDate] = useState("");
  const [notes, setNotes] = useState("");

  const treatmentText = extractText(treatment);

  return (
    <section
      className="mt-8 w-full min-w-0 space-y-6 rounded-3xl border border-violet-300/20 bg-[#171225] p-6 text-white shadow-2xl"
      style={{
        gridColumn: "1 / -1",
        flex: "0 0 100%",
        width: "100%",
        clear: "both",
      }}
    >
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-violet-300">
          PHYTO-NET | PLANT MEDICINE MANAGEMENT
        </p>
        <h2 className="mt-2 text-2xl font-bold">
          Disease treatment and recovery centre
        </h2>
        <p className="mt-2 text-sm leading-6 text-white/65">
          Treatment information is connected to the scanned plant diagnosis.
        </p>
      </header>

      <div className="rounded-2xl border border-violet-300/20 bg-violet-400/10 p-5">
        <p className="text-xs uppercase tracking-wider text-violet-200">Plant</p>
        <h3 className="mt-1 text-xl font-semibold">
          {plantName || "Plant identification not confirmed"}
        </h3>
        <p className="mt-4 text-xs uppercase tracking-wider text-violet-200">
          Detected disease
        </p>
        <h3 className="mt-1 text-xl font-semibold">
          {diseaseName || "Disease not confirmed"}
        </h3>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Disease explanation</h3>
        <p className="mt-2 whitespace-pre-line text-sm leading-7 text-white/70">
          {description || "No detailed disease explanation was returned. Further diagnosis is required."}
        </p>
        {cause && (
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-white/65">
            <strong className="text-white">Possible cause:</strong>{" "}
            {cause}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-violet-300/20 bg-white/[0.04] p-5">
        <h3 className="text-lg font-semibold">Medicine information</h3>
        {treatmentText ? (
          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-white/75">
            {treatmentText}
          </p>
        ) : (
          <p className="mt-3 text-sm leading-7 text-white/65">
            No medicine recommendation was returned for this diagnosis.
            A locally approved treatment must be verified before a product
            can be recommended.
          </p>
        )}
        <p className="mt-4 text-xs leading-6 text-amber-200/90">
          Provider suggestions are not proof of local product approval.
          Never assume that a medicine is suitable for a crop without
          professional verification.
        </p>
      </div>

      <div className="rounded-2xl border border-violet-300/20 bg-white/[0.04] p-5">
        <h3 className="text-lg font-semibold">Medicine verification record</h3>
        <p className="mt-2 text-sm text-white/60">
          Record the product confirmed by a qualified agricultural professional.
        </p>

        <label className="mt-4 block text-sm font-medium">
          Verified product name
          <input
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder="Enter the professionally verified product"
            className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 p-3 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="mt-4 block text-sm font-medium">
          Verifying agricultural professional
          <input
            value={specialist}
            onChange={(e) => setSpecialist(e.target.value)}
            placeholder="Professional or agricultural service"
            className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 p-3 text-white outline-none focus:border-violet-400"
          />
        </label>

        <label className="mt-4 flex items-start gap-3 text-sm leading-6">
          <input
            type="checkbox"
            checked={verified}
            onChange={(e) => setVerified(e.target.checked)}
            className="mt-1 accent-violet-500"
          />
          The product and its suitability have been verified by a qualified
          agricultural professional against the approved instructions.
        </label>

        <div className="mt-4 rounded-xl bg-black/20 p-3">
          <p className="text-sm font-semibold">
            Verification status
          </p>
          <p className={`mt-1 text-sm ${verified && productName.trim() && specialist.trim() ? "text-green-300" : "text-amber-200"}`}>
            {verified && productName.trim() && specialist.trim()
              ? "Verification recorded"
              : "Awaiting professional verification"}
          </p>
          <p className="mt-2 text-xs leading-5 text-white/50">
            Checking this box records an attestation; it does not independently
            verify the product or its approval.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-violet-300/20 bg-white/[0.04] p-5">
        <h3 className="text-lg font-semibold">Recovery management</h3>
        <p className="mt-2 text-sm leading-6 text-white/65">
          Set the next inspection date to monitor the plant. This is a
          monitoring reminder, not a chemical application date.
        </p>

        <label className="mt-4 block text-sm font-medium">
          Next plant inspection
          <input
            type="date"
            value={reviewDate}
            onChange={(e) => setReviewDate(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 p-3 text-white"
          />
        </label>

        <label className="mt-4 block text-sm font-medium">
          Follow-up observations
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Record changes observed during the next inspection..."
            rows={3}
            className="mt-2 w-full rounded-xl border border-white/15 bg-black/20 p-3 text-white outline-none focus:border-violet-400"
          />
        </label>
      </div>

      <div className="rounded-2xl border border-white/10 p-4">
        <h3 className="font-semibold">Treatment management status</h3>
        <p className="mt-2 text-sm text-white/65">
          {verified && productName.trim() && specialist.trim()
            ? "Professional verification has been recorded. Follow the approved product instructions."
            : "Medicine selection and application schedule remain pending professional verification."}
        </p>
        <p className="mt-3 text-sm text-violet-200">
          Next inspection: {reviewDate || "Not scheduled"}
        </p>
        {notes && (
          <p className="mt-3 whitespace-pre-line text-sm text-white/65">
            {notes}
          </p>
        )}
      </div>
    </section>
  );
}
