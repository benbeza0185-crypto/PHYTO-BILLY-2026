"use client";

import Link from "next/link";
import PlantDiseaseClassifier from "@/components/PlantDiseaseClassifier";

const stages = [
  ["01", "Image acquisition", "Capture a clear photograph of the plant."],
  ["02", "Image processing", "Prepare the image for AI analysis."],
  ["03", "Model classification", "Compare visual patterns with learned plant classes."],
  ["04", "Result interpretation", "Review ranked predictions and verify the findings."],
];

export default function PlantDiagnosisPage() {
  return (
    <main className="min-h-screen bg-[#f5f1e9] text-[#25152f]">
      <section className="relative isolate overflow-hidden bg-[#14251b] text-white">
        <div className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85')" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#160d20]/95 via-[#160d20]/75 to-[#160d20]/35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#10251c]/80 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 py-8 md:px-12">
          <div className="flex items-center justify-between">
            <Link href="/diseases" className="text-3xl font-bold tracking-tight">
              PHYTO<span className="text-purple-300">-NET</span>
            </Link>
            <Link href="/diseases" className="rounded-full border border-white/40 px-5 py-2 text-sm hover:bg-white/10">
              Back to Plant Diseases
            </Link>
          </div>

          <div className="grid items-center gap-12 py-20 lg:grid-cols-[1fr_400px]">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-purple-300">
                PHYTO-NET · Plant Intelligence
              </p>
              <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
                Plant Disease
                <span className="block text-purple-300">Diagnosis Centre</span>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/85">
                Explore AI-assisted plant disease classification through image
                analysis and machine learning. Submit a plant photograph to
                receive ranked predictions from the PHYTO-NET model.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#diagnosis-workspace" className="rounded-full bg-purple-300 px-8 py-4 font-bold text-[#25152f] hover:bg-white">
                  Start diagnosis →
                </a>
                <a href="#scientific-method" className="rounded-full border border-white/60 px-8 py-4 font-semibold hover:bg-white/10">
                  Explore the method
                </a>
              </div>
              
            </div>

            
          </div>
        </div>
      </section>

      <section id="diagnosis-workspace" className="scroll-mt-8 px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-purple-700">Diagnostic workspace</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">Analyse a plant image</h2>
          <p className="mt-4 max-w-2xl leading-8 text-[#6c6171]">
            Upload or capture a plant photograph. The classification model will
            examine its visual features and return its highest-ranked predictions.
          </p>
          <div className="mt-9 rounded-3xl border border-[#ded4e2] bg-white p-4 shadow-xl md:p-9">
            <PlantDiseaseClassifier />
          </div>
        </div>
      </section>

      <section id="scientific-method" className="border-y border-purple-100 bg-[#eee7f3] px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-purple-700">Scientific method</p>
          <h2 className="mt-4 text-3xl font-bold md:text-5xl">How AI assessment works</h2>
          <p className="mt-4 max-w-2xl leading-8 text-[#6c6171]">
            The classification process follows four stages, from image preparation
            to interpretation of the model output.
          </p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map(([number, title, description]) => (
              <article key={number} className="rounded-2xl border border-purple-100 bg-white p-6 shadow-sm">
                <p className="text-3xl font-bold text-purple-500">{number}</p>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#6c6171]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl bg-[#25152f] p-8 text-white md:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-purple-300">Scientific limitations</p>
          <h2 className="mt-4 text-3xl font-bold">Understanding the results</h2>
          <div className="mt-7 grid gap-6 leading-8 text-purple-100/80 md:grid-cols-3">
            <p>The model was designed to classify 38 categories across 14 crop types. It cannot identify every plant species or disease.</p>
            <p>Image quality, lighting, leaf condition and background details can influence results. A high confidence score does not guarantee correctness.</p>
            <p>Use results as educational guidance. Confirm suspected diseases with a qualified agricultural specialist before important plant-care decisions.</p>
          </div>
        </div>
      </section>

      <footer className="bg-[#180d21] px-5 py-8 text-center text-sm text-purple-200/70">
        PHYTO-NET · Plant Intelligence · Born in Rwanda. Built for the World.
      </footer>
    </main>
  );
}
