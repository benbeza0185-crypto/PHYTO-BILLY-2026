
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Bell,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const features = [
  {
    title: "Plant Explorer",
    description: "Discover plant species from Rwanda and across the world.",
    href: "/plants",
    image:
      "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Plant Encyclopedia",
    description: "Explore botanical information, classifications and plant knowledge.",
    href: "/encyclopedia",
    image:
      "https://images.unsplash.com/photo-1483794344563-d27a8d18014e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Research Centre",
    description: "Explore botanical research, biodiversity and scientific discoveries.",
    href: "/research",
    image:
      "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "Plant Health",
    description: "Learn about plant diseases, healthy growth and plant care.",
    href: "/health",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1000&q=85",
  },
];

const learningLinks = [
  {
    title: "Botanical Library",
    description: "Books, articles and botanical learning resources.",
    href: "/library",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Plant Courses",
    description: "Build your knowledge through structured lessons.",
    href: "/courses",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    title: "Botanical Games",
    description: "Explore plant science through interactive learning.",
    href: "/games",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85",
  },
];

const forestBackground = {
  backgroundImage:
    "linear-gradient(90deg, rgba(12,27,20,0.94), rgba(12,27,20,0.72), rgba(12,27,20,0.84)), url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2000&q=90')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f8f5fb] text-[#302044]">

      {/* HEADER */}
      <header className="flex flex-wrap items-center justify-between gap-5 px-6 py-6 lg:px-10">
        <div>
          <p className="text-sm font-semibold text-[#8b7a99]">
            Welcome to PHYTO-NET
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            Discover botanical knowledge.
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <form
            action="/plants"
            method="GET"
            className="flex w-full max-w-[360px] items-center gap-3 rounded-2xl border border-[#e9e0f0] bg-white px-4 py-3 shadow-sm"
          >
            <Search size={19} className="text-[#8b7a99]" />
            <input
              type="search"
              name="q"
              placeholder="Search for a plant..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#a99bb2]"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#7540b8] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#5c2d96]"
            >
              Search
            </button>
          </form>

          <Link
            href="/notifications"
            aria-label="Notifications"
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e9e0f0] bg-white text-[#65418c] shadow-sm transition hover:bg-[#f2eafa]"
          >
            <Bell size={20} />
          </Link>
        </div>
      </header>

      <main className="space-y-12 px-5 pb-12 lg:px-10">

        {/* HERO SECTION */}
        <section
          className="relative isolate overflow-hidden rounded-[32px] px-7 py-12 shadow-xl sm:px-12 lg:px-14 lg:py-16"
          style={forestBackground}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#10261b]/40 via-transparent to-[#10261b]/30" />

          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">

            {/* HERO TEXT */}
            <div className="max-w-2xl">
              <p className="mb-5 text-xs font-bold tracking-[0.28em] text-[#d9c0ff] sm:text-sm">
                THE GLOBAL PLANT INTELLIGENCE NETWORK
              </p>

              <h2 className="text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Discover the
                <br />
                world of
                <br />
                <span className="text-[#d6b8ff]">plants.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Explore botanical science, discover plant species, learn
                about biodiversity and connect with knowledge from around
                the world.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/plants"
                  className="inline-flex items-center gap-3 rounded-xl bg-[#a879e8] px-6 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#9561d5]"
                >
                  Explore plants
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/about"
                  className="inline-flex items-center rounded-xl border border-white/40 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  About PHYTO-NET
                </Link>
              </div>

              <p className="mt-10 text-xs font-bold tracking-[0.25em] text-white/90">
                BORN IN RWANDA. BUILT FOR THE WORLD.
              </p>
            </div>

            {/* OFFICIAL PHYTO-NET MASCOT */}
            <div className="relative hidden min-h-[400px] items-center justify-center lg:flex xl:min-h-[470px]">

              {/* Soft forest atmosphere */}
              <div className="absolute inset-[5%] rounded-full bg-[#71966a]/20 blur-[100px]" />

              {/* Equal blending on all four sides */}
              <div
                className="relative flex h-[440px] w-full items-center justify-center xl:h-[510px]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse at center, black 58%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                  maskImage:
                    "radial-gradient(ellipse at center, black 58%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0.45) 84%, transparent 100%)",
                }}
              >
                <Image
                  src="/phyto-net-mascot.png"
                  alt="Official PHYTO-NET monkey mascot"
                  width={650}
                  height={650}
                  priority
                  className="relative z-10 h-[440px] w-[440px] object-contain drop-shadow-[0_18px_35px_rgba(0,0,0,0.30)] xl:h-[510px] xl:w-[510px]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* EXPLORE PHYTO-NET */}
        <section className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-[#9369bd]">
              EXPLORE PHYTO-NET
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              A world of botanical discovery
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#897b94]">
              Explore scientific information, plant knowledge and
              opportunities to learn about the natural world.
            </p>
          </div>

          <Link
            href="/encyclopedia"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#7540b8] hover:text-[#51218f]"
          >
            Explore the network
            <ArrowRight size={17} />
          </Link>
        </section>

        {/* FEATURE CARDS */}
        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => (
            <Link
              href={feature.href}
              key={feature.title}
              className="group overflow-hidden rounded-[24px] border border-[#e9e0f0] bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={feature.image}
                  alt={feature.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1b1027]/75 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-lg bg-[#28133d]/70 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
                  0{index + 1}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold transition group-hover:text-[#7540b8]">
                  {feature.title}
                </h3>

                <p className="mt-3 min-h-[60px] text-sm leading-6 text-[#897b94]">
                  {feature.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#eee7f3] pt-4 text-sm font-bold text-[#7540b8]">
                  Discover more
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>
          ))}
        </section>

        {/* DAILY BOTANICAL DISCOVERY */}
        <section
          className="overflow-hidden rounded-[30px] p-5 sm:p-8"
          style={{
            backgroundImage:
              "linear-gradient(rgba(246,241,250,0.90), rgba(246,241,250,0.94)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1800&q=85')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="overflow-hidden rounded-[24px]">
              <img
                src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1200&q=85"
                alt="Green botanical plants"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>

            <div className="py-4 lg:px-6">
              <div className="text-sm font-bold text-[#7540b8]">
                DAILY BOTANICAL DISCOVERY
              </div>

              <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Something new
                <br />
                to discover every day.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#756780]">
                Discover interesting botanical facts, explore plant
                science and learn about the extraordinary diversity
                of the plant kingdom.
              </p>

              <Link
                href="/articles"
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#7540b8] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#51218f]"
              >
                Read botanical articles
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* OUR MISSION */}
        <section className="grid items-center gap-8 overflow-hidden rounded-[30px] border border-[#e9e0f0] bg-[#eee5f7] p-6 sm:p-9 lg:grid-cols-2">
          <div className="py-4">
            <p className="text-xs font-bold tracking-[0.25em] text-[#7540b8]">
              OUR MISSION
            </p>

            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Connecting people
              <br />
              with the world of plants.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#756780]">
              PHYTO-NET is a botanical knowledge platform created to
              make plant science, biodiversity and research more
              accessible. Born in Rwanda, it aims to connect learners,
              researchers and plant enthusiasts with knowledge from
              around the world.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#7540b8] hover:text-[#51218f]"
            >
              Learn about our mission
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative min-h-[280px] overflow-hidden rounded-[24px]">
            <img
              src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85"
              alt="Green natural landscape"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#15291d]/80 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7">
              <p className="text-xs font-bold tracking-[0.25em] text-white/80">
                PHYTO-NET
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Born in Rwanda.
                <br />
                Built for the World.
              </h3>
            </div>
          </div>
        </section>

        {/* CONTINUE EXPLORING */}
        <section>
          <div className="mb-7">
            <p className="text-xs font-bold tracking-[0.22em] text-[#9369bd]">
              KEEP DISCOVERING
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Continue exploring
            </h2>
            <p className="mt-2 text-sm text-[#897b94]">
              Learning resources and interactive botanical experiences.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {learningLinks.map((item) => (
              <Link
                href={item.href}
                key={item.title}
                className="group overflow-hidden rounded-[24px] border border-[#e9e0f0] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#211331]/70 to-transparent" />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-bold group-hover:text-[#7540b8]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#897b94]">
                    {item.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between text-sm font-bold text-[#7540b8]">
                    Start exploring
                    <ChevronRight
                      size={19}
                      className="transition group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* GLOBAL NETWORK BANNER */}
        <section className="relative overflow-hidden rounded-[28px] bg-[#28133d] px-7 py-10 text-white sm:px-10">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-[#8652c1]/25 blur-3xl" />

          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-sm font-bold text-[#d6b8ff]">
                THE GLOBAL PLANT INTELLIGENCE NETWORK
              </div>

              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                Knowledge for a greener world.
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
                Explore botanical knowledge and connect with the
                world of plants through PHYTO-NET.
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-3 rounded-xl bg-[#a879e8] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#9561d5]"
            >
              Discover PHYTO-NET
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-[#e9e0f0] bg-white px-6 py-8 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-bold tracking-wide text-[#51218f]">
              PHYTO-NET
            </p>
            <p className="mt-1 text-xs text-[#897b94]">
              The Global Plant Intelligence Network
            </p>
          </div>

          <p className="text-xs text-[#897b94]">
            Born in Rwanda. Built for the World.
          </p>

          <p className="text-xs text-[#897b94]">
            © 2026 PHYTO-NET
          </p>
        </div>
      </footer>
    </div>
  );
}
