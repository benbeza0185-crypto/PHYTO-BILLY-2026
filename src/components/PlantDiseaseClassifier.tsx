"use client";

import { useCallback, useRef, useState } from "react";
import PlantGlobalContext, {
  type PlantWeatherContext,
} from "@/components/PlantGlobalContext";
type Suggestion = {
  id?: string;
  name?: string;
  probability?: number;
  details?: {
    local_name?: unknown;
    description?: unknown;
    cause?: unknown;
    common_names?: unknown;
    taxonomy?: unknown;
    rank?: unknown;
    gbif_id?: unknown;
    inaturalist_id?: unknown;
    synonyms?: unknown;
    watering?: unknown;
    propagation_methods?: unknown;
    treatment?: {
      prevention?: string[];
    };
  };
};

type ProviderResult = {
  is_plant?: {
    binary?: boolean;
    probability?: number;
  };
  classification?: {
    suggestions?: Suggestion[];
  };
  is_healthy?: {
    binary?: boolean;
    probability?: number;
  };
  disease?: {
    suggestions?: Suggestion[];
  };
};

type DiagnosisResult = {
  success?: boolean;
  provider?: string;
  identification?: {
    result?: ProviderResult;
  } | null;
  identificationError?: string | null;
  healthAssessment?: {
    result?: ProviderResult;
  } | null;
  healthAssessmentError?: string | null;
  observations?: Record<string, string>;
  completeness?: "complete" | "partial";
  error?: string;
};


function displayValue(value: unknown): string {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(displayValue).filter(Boolean).join(", ");
  }

  if (value && typeof value === "object") {
    if ("value" in value) {
      return displayValue((value as { value: unknown }).value);
    }

    return Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => {
        const rendered = displayValue(item);
        return rendered ? `${key}: ${rendered}` : "";
      })
      .filter(Boolean)
      .join(", ");
  }

  return "";
}

export default function PlantDiseaseClassifier() {
  const fileInput = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [description, setDescription] = useState("");
  const [farmerDuration, setFarmerDuration] = useState("");
  const [farmerSpread, setFarmerSpread] = useState("");
  const [farmerWatering, setFarmerWatering] = useState("");
  const [farmerSoil, setFarmerSoil] = useState("");
  const [farmerStage, setFarmerStage] = useState("");
  const [weatherContext, setWeatherContext] =
    useState<PlantWeatherContext | null>(null);

  const handleWeatherContext = useCallback(
    (context: PlantWeatherContext | null) => {
      setWeatherContext(context);
    },
    []
  );

  function handleFiles(selectedFiles: FileList | null) {
    if (!selectedFiles) return;

    const selected = Array.from(selectedFiles);

    if (selected.length === 0) return;

    if (selected.length > 5) {
      setError("You can upload a maximum of five images.");
      return;
    }

    for (const file of selected) {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        setError("Only JPEG, PNG and WebP images are supported.");
        return;
      }

      if (file.size > 8 * 1024 * 1024) {
        setError("Each image must be smaller than 8 MB.");
        return;
      }
    }

    previews.forEach((url) => URL.revokeObjectURL(url));

    setFiles(selected);
    setPreviews(selected.map((file) => URL.createObjectURL(file)));
    setDiagnosis(null);
    setError("");
  }

  function clearImages() {
    previews.forEach((url) => URL.revokeObjectURL(url));

    setFiles([]);
    setPreviews([]);
    setDiagnosis(null);
    setError("");

    if (fileInput.current) {
      fileInput.current.value = "";
    }
  }

  async function analysePlant() {
    if (files.length === 0) {
      setError("Upload at least one clear plant photograph for identification and health assessment.");
      return;
    }

    setLoading(true);
    setError("");
    setDiagnosis(null);

    try {
      const formData = new FormData();

      files.forEach((file) => {
        formData.append("images", file);
      });
      formData.append("symptoms", description);
      formData.append("duration", farmerDuration);
      formData.append("affectedArea", farmerSpread);
      formData.append("watering", farmerWatering);
      formData.append("soil", farmerSoil);
      formData.append("growthStage", farmerStage);
      formData.append(
        "locationWeather",
        JSON.stringify(weatherContext)
      );

      const response = await fetch("/api/diagnosis", {
        method: "POST",
        body: formData,
      });

      const data: DiagnosisResult = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Plant assessment failed.");
      }

      if (!data.identification && !data.healthAssessment) {
        throw new Error("The provider returned no usable plant analysis.");
      }

      setDiagnosis(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to analyse the plant photographs."
      );
    } finally {
      setLoading(false);
    }
  }

  const identificationResult = diagnosis?.identification?.result;
  const providerResult = diagnosis?.healthAssessment?.result;

  const plantDetected = providerResult?.is_plant?.binary;
  const plantSuggestions =
    identificationResult?.classification?.suggestions ?? [];

  const health = providerResult?.is_healthy;
  const diseaseSuggestions =
    providerResult?.disease?.suggestions ?? [];

  const leadingPlant = plantSuggestions[0];
  const leadingDisease = diseaseSuggestions[0];

  const plantName =
    leadingPlant?.name || "Plant identification unavailable";

  const diseaseName =
    leadingDisease?.name || "No disease suggestion returned";

  const hasAssessment = Boolean(diagnosis);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-8">
        {/* LEFT: PHOTOGRAPHS AND FARMER OBSERVATIONS */}
        <section>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">
            Plant image analysis
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-[#251b30]">
            Identify and examine your plant
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#6c6171]">
            Upload clear photographs of the whole plant and affected
            leaves. PHYTO-NET will request plant identification and
            health assessment from its analysis provider.
          </p>

          <input
            ref={fileInput}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={(event) => handleFiles(event.target.files)}
            className="hidden"
          />

          <div className="mt-6 rounded-2xl border border-purple-100 bg-white p-5">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => fileInput.current?.click()}
                className="rounded-xl bg-[#382447] px-5 py-3 text-sm font-semibold text-white hover:bg-[#523465]"
              >
                Select plant photographs
              </button>

              <button
                type="button"
                onClick={clearImages}
                className="rounded-xl border border-[#d9cddd] px-5 py-3 text-sm font-semibold text-[#382447] hover:bg-[#f5f0f7]"
              >
                Clear photographs
              </button>
            </div>

            {previews.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-3">
                {previews.map((preview, index) => (
                  <img
                    key={preview}
                    src={preview}
                    alt={`Uploaded plant photograph ${index + 1}`}
                    className="h-44 w-full rounded-xl border border-[#e4dce7] object-cover"
                  />
                ))}
              </div>
            )}

            <p className="mt-4 text-xs leading-6 text-[#756b79]">
              Use clear, well-lit images. Include the entire plant,
              close-ups of affected leaves and, where possible, the
              stem and underside of leaves. Maximum five images,
              8 MB each.
            </p>
          </div>

          {/* FARMER OBSERVATIONS */}
          <div className="mt-6 rounded-2xl border border-purple-200 bg-purple-50 p-5">
            <h3 className="text-lg font-bold text-[#382447]">
              Additional Information (Optional)
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#6c6171]">
              You may provide extra details to improve the assessment.
              Every field in this section is optional. You can leave
              everything blank and continue using your plant photograph.
              These observations are not independently verified by the image model.
            </p>

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              Describe the visible symptoms
            </label>

            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={4}
              maxLength={2000}
              placeholder="Describe leaf colour, spots, wilting, unusual growth, affected stems or other visible changes..."
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white px-4 py-3 text-sm leading-6 outline-none focus:border-purple-500"
            />

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              How long has the problem been present?
            </label>

            <select
              value={farmerDuration}
              onChange={(event) => setFarmerDuration(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white p-3 text-sm"
            >
              <option value="">Choose an answer</option>
              <option>It started today</option>
              <option>1–3 days</option>
              <option>About one week</option>
              <option>Several weeks</option>
              <option>More than one month</option>
              <option>I am not sure</option>
            </select>

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              How much of the plant is affected?
            </label>

            <select
              value={farmerSpread}
              onChange={(event) => setFarmerSpread(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white p-3 text-sm"
            >
              <option value="">Choose an answer</option>
              <option>One or two leaves</option>
              <option>Several leaves</option>
              <option>Most of the plant</option>
              <option>Several plants in the same area</option>
              <option>I am not sure</option>
            </select>

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              How often is the plant watered?
            </label>

            <select
              value={farmerWatering}
              onChange={(event) => setFarmerWatering(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white p-3 text-sm"
            >
              <option value="">Choose an answer</option>
              <option>Regularly</option>
              <option>Very little water</option>
              <option>Very frequently</option>
              <option>After rainfall</option>
              <option>I am not sure</option>
            </select>

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              What is the soil like?
            </label>

            <select
              value={farmerSoil}
              onChange={(event) => setFarmerSoil(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white p-3 text-sm"
            >
              <option value="">Choose an answer</option>
              <option>Sandy and drains quickly</option>
              <option>Clay and holds water</option>
              <option>Loamy soil</option>
              <option>Heavy or often waterlogged</option>
              <option>I do not know</option>
            </select>

            <label className="mt-5 block text-sm font-semibold text-[#382447]">
              What stage is the plant in?
            </label>

            <select
              value={farmerStage}
              onChange={(event) => setFarmerStage(event.target.value)}
              className="mt-2 w-full rounded-xl border border-[#d9cddd] bg-white p-3 text-sm"
            >
              <option value="">Choose an answer</option>
              <option>Seedling</option>
              <option>Young growing plant</option>
              <option>Mature plant</option>
              <option>Flowering</option>
              <option>Producing fruit or seeds</option>
              <option>I do not know</option>
            </select>
          </div>

          <button
            type="button"
            onClick={analysePlant}
            disabled={files.length === 0 || loading}
            className="mt-6 w-full rounded-xl bg-[#65477b] px-6 py-4 text-sm font-semibold text-white hover:bg-[#523465] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Identifying plant and assessing health..."
              : "Identify plant and assess health"}
          </button>

          {loading && (
            <p className="mt-3 text-sm leading-6 text-purple-800" aria-live="polite">
              The analysis provider is examining your photographs.
              Please wait for the results.
            </p>
          )}

          {error && (
            <p className="mt-4 rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm leading-6 text-purple-900">
              {error}
            </p>
          )}
        </section>

        {/* RIGHT: IDENTIFICATION AND DISEASE REPORT */}
        <section className="rounded-2xl border border-[#e4dce7] bg-[#faf8fb] p-5 md:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-700">
            Scientific assessment
          </p>

          <h2 className="mt-2 text-2xl font-semibold text-[#251b30]">
            Plant identification and health report
          </h2>

          {!hasAssessment && (
            <p className="mt-6 text-sm leading-7 text-[#6c6171]">
              Your plant identification, health assessment and
              disease suggestions will appear here after image analysis.
            </p>
          )}

          {hasAssessment && (
            <div className="mt-6 space-y-6">
              {/* PLANT DETECTION */}
              <div className="rounded-xl bg-[#eee7f0] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-800">
                  Plant detection
                </p>

                <h3 className="mt-2 text-lg font-bold text-[#251b30]">
                  {plantDetected === true
                    ? "A plant was detected"
                    : plantDetected === false
                      ? "Plant detection was unsuccessful"
                      : "Plant detection is inconclusive"}
                </h3>

                {typeof providerResult?.is_plant?.probability === "number" && (
                  <p className="mt-2 text-sm text-[#625866]">
                    Detection probability:{" "}
                    {(providerResult.is_plant.probability * 100).toFixed(1)}%
                  </p>
                )}
              </div>

              {/* SPECIES IDENTIFICATION */}
              <div>
                <h3 className="text-lg font-bold text-[#382447]">
                  Plant species identification
                </h3>

                {diagnosis?.identificationError ? (
                  <p className="mt-3 text-sm leading-6 text-[#6c6171]">
                    Species identification could not be completed: {diagnosis.identificationError}
                  </p>
                ) : plantSuggestions.length === 0 ? (
                  <p className="mt-3 text-sm leading-6 text-[#6c6171]">
                    The provider did not return a reliable plant species.
                    Try a clearer photograph showing the leaves and whole plant.
                  </p>
                ) : (
                  <div className="mt-3 space-y-3">
                    {plantSuggestions.slice(0, 1).map((item) => (
                      <article
                        key={item.id ?? item.name}
                        className="rounded-xl border border-[#e4dce7] bg-white p-4"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                          Primary identification
                        </p>

                        <h4 className="mt-2 font-bold text-[#382447]">
                          {item.name || "Unnamed species"}
                        </h4>

                        {typeof item.probability === "number" && (
                          <p className="mt-1 text-sm text-[#625866]">
                            Model probability:{" "}
                            {(item.probability * 100).toFixed(1)}%
                          </p>
                        )}

                        {displayValue(item.details?.common_names) && (
                          <p className="mt-2 text-sm text-[#625866]">
                            Common names: {displayValue(item.details?.common_names)}
                          </p>
                        )}
                        {displayValue(item.details?.taxonomy) && (
                          <p className="mt-2 text-sm text-[#625866]">
                            Taxonomy: {displayValue(item.details?.taxonomy)}
                          </p>
                        )}
                        {displayValue(item.details?.rank) && (
                          <p className="mt-2 text-sm text-[#625866]">
                            Classification rank: {displayValue(item.details?.rank)}
                          </p>
                        )}
                        {displayValue(item.details?.gbif_id) && (
                          <p className="mt-2 text-sm text-[#625866]">
                            GBIF reference: {displayValue(item.details?.gbif_id)}
                          </p>
                        )}

                        {displayValue(item.details?.description) && (
                          <p className="mt-2 text-sm leading-6 text-[#625866]">
                            {displayValue(item.details?.description)}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* HEALTH ASSESSMENT */}
              <div className="rounded-xl border border-[#e4dce7] bg-white p-5">
                <h3 className="font-bold text-[#382447]">
                  Plant health assessment
                </h3>

                {!health ? (
                  <p className="mt-3 text-sm leading-6 text-[#6c6171]">
                    No health result was returned. Do not assume that
                    the plant is healthy or diseased.
                  </p>
                ) : (
                  <>
                    <p className="mt-3 text-lg font-semibold text-[#251b30]">
                      {health.binary
                        ? "The model considers the plant healthy"
                        : "The model detected possible health concerns"}
                    </p>

                    {typeof health.probability === "number" && (
                      <p className="mt-2 text-sm text-[#625866]">
                        Model probability:{" "}
                        {(health.probability * 100).toFixed(1)}%
                      </p>
                    )}
                  </>
                )}
              </div>

              {/* DISEASE SUGGESTIONS */}
              <div>
                <h3 className="text-lg font-bold text-[#382447]">
                  Possible disease explanations
                </h3>

                {diagnosis?.healthAssessmentError ? (
                  <p className="mt-3 text-sm leading-6 text-[#6c6171]">
                    Health assessment could not be completed: {diagnosis.healthAssessmentError}
                  </p>
                ) : diseaseSuggestions.length === 0 ? (
                  <p className="mt-3 text-sm leading-6 text-[#6c6171]">
                    No disease suggestion was returned. This does not prove that the plant has no disease.
                  </p>
                ) : (
                  <div className="mt-3 space-y-4">
                    {diseaseSuggestions.slice(0, 1).map((item) => (
                      <article
                        key={item.id ?? item.name}
                        className="rounded-xl border border-[#e4dce7] bg-white p-5"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-purple-700">
                          Leading health finding
                        </p>

                        <h4 className="mt-2 font-bold text-[#382447]">
                          {item.name || "Unidentified condition"}
                        </h4>

                        {typeof item.probability === "number" && (
                          <p className="mt-2 text-sm text-purple-800">
                            Model probability:{" "}
                            {(item.probability * 100).toFixed(1)}%
                          </p>
                        )}

                        {displayValue(item.details?.local_name) && (
                          <p className="mt-2 text-sm text-[#625866]">
                            Local name: {displayValue(item.details?.local_name)}
                          </p>
                        )}

                        {displayValue(item.details?.description) && (
                          <div className="mt-4">
                            <p className="text-sm font-semibold text-[#382447]">
                              Explanation
                            </p>
                            <p className="mt-1 text-sm leading-7 text-[#625866]">
                              {displayValue(item.details?.description)}
                            </p>
                          </div>
                        )}

                        {displayValue(item.details?.cause) && (
                          <div className="mt-3">
                            <p className="text-sm font-semibold text-[#382447]">
                              Possible cause
                            </p>
                            <p className="mt-1 text-sm leading-7 text-[#625866]">
                              {displayValue(item.details?.cause)}
                            </p>
                          </div>
                        )}

                        {item.details?.treatment?.prevention &&
                          item.details?.treatment.prevention.length > 0 && (
                            <div className="mt-4">
                              <p className="text-sm font-semibold text-[#382447]">
                                Prevention information
                              </p>
                              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#625866]">
                                {item.details?.treatment.prevention.map(
                                  (entry, entryIndex) => (
                                    <li key={entryIndex}>{entry}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* EVIDENCE AND VERIFICATION */}
              <div className="rounded-xl border border-purple-200 bg-purple-50 p-5">
                <h3 className="font-bold text-[#382447]">
                  Diagnosis verification status
                </h3>

                <p className="mt-2 text-sm font-semibold text-purple-900">
                  AI assessment — professional confirmation required
                </p>

                <p className="mt-2 text-sm leading-7 text-[#625866]">
                  The results above are model-generated possibilities,
                  not a guaranteed or professionally verified diagnosis.
                  A qualified agricultural specialist should compare
                  the photographs, plant history and physical symptoms
                  before a final diagnosis or treatment decision.
                </p>
              </div>

              {/* FARMER OBSERVATIONS */}
              <div className="rounded-xl border border-[#e4dce7] bg-white p-5">
                <h3 className="font-bold text-[#382447]">
                  Farmer observations for review
                </h3>

                <dl className="mt-3 space-y-3 text-sm">
                  <div>
                    <dt className="font-semibold text-[#382447]">Symptoms</dt>
                    <dd className="mt-1 whitespace-pre-line text-[#625866]">
                      {description || "Not provided"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#382447]">Duration</dt>
                    <dd className="mt-1 text-[#625866]">{farmerDuration || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#382447]">Affected area</dt>
                    <dd className="mt-1 text-[#625866]">{farmerSpread || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#382447]">Watering history</dt>
                    <dd className="mt-1 text-[#625866]">{farmerWatering || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#382447]">Soil type</dt>
                    <dd className="mt-1 text-[#625866]">{farmerSoil || "Not provided"}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[#382447]">Growth stage</dt>
                    <dd className="mt-1 text-[#625866]">{farmerStage || "Not provided"}</dd>
                  </div>
                </dl>
              </div>
            </div>
          )}

          <div className="mt-6 rounded-xl bg-[#eee7f0] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#513960]">
              Scientific reliability
            </p>
            <p className="mt-2 text-sm leading-6 text-[#625866]">
              A model probability is not proof. Similar symptoms can
              have different causes, and some conditions require
              laboratory or physical examination.
            </p>
          </div>
        </section>
      </div>

      {diagnosis && (
        <PlantGlobalContext
          plantName={plantName}
          diseaseName={diseaseName}
          onWeatherContext={handleWeatherContext}
        />
      )}
    </div>
  );
}
