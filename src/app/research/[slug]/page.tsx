
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { researchRecords } from "@/lib/research";

export function generateStaticParams() {
  return researchRecords.map((record) => ({
    slug: record.slug,
  }));
}

export default async function ResearchArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const record = researchRecords.find(
    (item) => item.slug === slug
  );

  if (!record) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#F5F0E8] text-[#291B3D]">

      <section className="bg-[#281B38] px-7 py-20 text-[#F8F0E6] md:px-16">
        <div className="mx-auto max-w-[1150px]">

          <Link
            href="/research"
            className="text-xs tracking-[0.2em] text-[#C5A4E1] hover:text-white"
          >
            ← BACK TO RESEARCH CENTER
          </Link>

          <p className="mt-16 text-xs tracking-[0.25em] text-[#C5A4E1]">
            PHYTO-NET RESEARCH RECORD {record.number}
          </p>

          <h1 className="mt-7 max-w-4xl text-4xl font-light leading-tight md:text-6xl">
            {record.title}
          </h1>

          <p className="mt-7 max-w-2xl leading-8 text-[#D8CDDF]">
            {record.summary}
          </p>

          <div className="mt-9 flex flex-wrap gap-6 text-xs text-[#C5A4E1]">
            <span>{record.author}</span>
            <span>{record.date}</span>
            <span>{record.category}</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1150px] px-7 py-16 md:px-16">

        <div className="relative aspect-[16/8] overflow-hidden">
          <Image
            src={record.image}
            alt={record.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-8 border-b border-[#DCD2E2] pb-8">
          <p className="text-xs tracking-[0.2em] text-[#8866A1]">
            PUBLICATION INFORMATION
          </p>

          <p className="mt-4 text-sm leading-8 text-[#665B6D]">
            Author: {record.author}
            <br />
            Publication year: {record.date}
            <br />
            Category: {record.category}
            <br />
            Record status: {record.status}
          </p>
        </div>

        <article className="max-w-3xl py-12">

          <p className="text-xs font-semibold tracking-[0.25em] text-[#8866A1]">
            RESEARCH ARTICLE
          </p>

          {record.sections.map((section, index) => (
            <section key={index} className="mt-12">
              <h2 className="text-3xl font-light">
                {section.heading}
              </h2>

              <p className="mt-5 text-base leading-9 text-[#665B6D]">
                {section.body}
              </p>
            </section>
          ))}

          <section className="mt-16 border-t border-[#DCD2E2] pt-10">
            <h2 className="text-2xl font-light">
              Keywords
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#665B6D]">
              {record.keywords.join(" · ")}
            </p>
          </section>

          <section className="mt-16 border-t border-[#DCD2E2] pt-10">
            <h2 className="text-2xl font-light">
              References and further reading
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#665B6D]">
              These references support further investigation
              of the subject. They are not presented as
              original PHYTO-NET research findings.
            </p>

            <div className="mt-6 space-y-5">
              {record.references.map((reference) => (
                <div key={reference.url}>
                  <p className="font-medium">
                    {reference.title}
                  </p>
                  <a
                    href={reference.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-sm text-[#76518F] underline"
                  >
                    View reference
                  </a>
                </div>
              ))}
            </div>
          </section>
        </article>

        <div className="border-t border-[#DCD2E2] py-10">
          <Link
            href="/research"
            className="text-xs font-semibold tracking-[0.2em] text-[#76518F]"
          >
            ← RETURN TO PHYTO-NET RESEARCH
          </Link>
        </div>

      </section>
    </main>
  );
}
