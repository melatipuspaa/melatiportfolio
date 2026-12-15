
import Link from "next/link";

export default function Hero() {
  const projects = [
    {
      number: "01",
      category: "Graphic Design",
      title: "Visual Experiments",
      description:
        "Social media designs, posters & random visual explorations.",
      image: "/image/eb854cbea2e988bb751ccd71a9d3fd06-Photoroom.png",
    },
    {
      number: "02",
      category: "Video Editing",
      title: "Moving Stories",
      description:
        "Fan edits, vlogs, short-form videos & creative cuts.",
      image: "/image/aa4b30448e99fc2767d90964ef5d12e8-Photoroom.png",
    },
    {
      number: "03",
      category: "Digital Media",
      title: "Little Details",
      description:
        "Thumbnails, image manipulation & digital creations.",
      image: "/image/a9f44d1ca378b9f1a1fab687ba645fcf-Photoroom.png",
    },
  ];

  return (
    <main className="relative overflow-hidden text-[#F3E8D6]">

      {/* HERO */}
      <section className="relative flex min-h-[90vh] flex-col justify-center px-6 py-24 md:px-12 lg:px-20">

        <div className="relative flex justify-center">

          <img
            src="/image/055978d77058ad7bf886adcc5ab2a561-Photoroom.png"
            alt=""
            className="pointer-events-none absolute left-[3%] top-1/2 hidden w-36 -translate-y-1/2 rotate-[-12deg] animate-[float_6s_ease-in-out_infinite] opacity-90 xl:block"
          />

          <img
            src="/image/255f0d5cdb56a237f7839f201a2342ae-Photoroom.png"
            alt=""
             className="pointer-events-none absolute right-[3%] top-1/2 hidden w-36 -translate-y-1/2 rotate-[15deg] animate-[float_8s_ease-in-out_infinite] opacity-90 xl:block"
          />

          <div className="relative z-10 text-center">

            <h1 className="text-6xl font-medium leading-[0.9] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-[9rem]">
              Little things,
              <br />
              <span className="font-serif italic text-[#C2B280]">
                made slowly.
              </span>
            </h1>

            <img
              src="/image/copi.png"
              alt=""
              className="mx-auto mt-8 w-28 rotate-[-6deg] animate-[float_5s_ease-in-out_infinite] drop-shadow-xl sm:w-36"
            />

            <p className="mx-auto mt-8 max-w-lg text-sm leading-8 text-[#E4CDAF]/65 md:text-base">
              A little corner of the internet where I collect
              ideas, visual experiments, fan edits, and everything
              in between. Made with curiosity, creativity,
              and probably too much music.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              {/*<Link
                href="/projects"
                className="rounded-full border border-[#C2B280]/50 bg-[#C2B280]/10 px-8 py-4 text-[10px] uppercase tracking-[0.25em] transition hover:bg-[#C2B280] hover:text-[#3a251a]"
              >
                Explore My Works ↗
              </Link>*/}

              <Link
                href="/contact"
                className="rounded-full border border-[#E4CDAF]/20 px-8 py-4 text-[10px] uppercase tracking-[0.25em] text-[#E4CDAF]/70 transition hover:border-[#C2B280] hover:text-[#C2B280]"
              >
                Say Hello
              </Link>

            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-0 right-0 flex justify-center">
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#E4CDAF]/30">
            Scroll to explore ↓
          </span>
        </div>

      </section>


      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-[#C2B280]/15 py-5">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">

          {[0, 1, 2, 3].map((item) => (
            <span
              key={item}
              className="font-serif text-2xl italic text-[#C2B280]/70"
            >
              DESIGN ✳ EDIT ✳ CREATE ✳ EXPERIMENT ✳ REPEAT ✳
            </span>
          ))}

        </div>
      </div>


      {/* SELECTED WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-28 md:px-12 lg:px-20">

        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-[10px] uppercase tracking-[0.35em] text-[#C2B280]">
              01 — A glimpse of my creativity
            </p>

            <h2 className="font-serif text-5xl italic md:text-7xl">
              Selected <span className="text-[#C2B280]">works.</span>
            </h2>
          </div>

        </div>


        {/* PROJECT CARDS */}
        <div className="grid gap-6 md:grid-cols-3">

          {projects.map((project) => (
            <Link
              href="/projects"
              key={project.number}
              className="group"
            >

              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E4CDAF]/10 bg-[#3a251a]/40">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-5 top-5 text-[10px] tracking-widest text-white/70">
                  {project.number}
                </span>

              </div>

              <p className="mt-5 text-[9px] uppercase tracking-[0.3em] text-[#C2B280]/60">
                {project.category}
              </p>

              <h3 className="mt-2 font-serif text-2xl italic transition group-hover:text-[#C2B280]">
                {project.title}
              </h3>

              <p className="mt-2 text-xs leading-6 text-[#E4CDAF]/45">
                {project.description}
              </p>

            </Link>
          ))}

        </div>


        {/* EXPLORE ALL WORKS BUTTON */}
        <div className="mt-14 flex justify-center">

          <Link
            href="/projects"
            className="rounded-full border border-[#C2B280]/50 bg-[#C2B280]/10 px-9 py-4 text-[10px] uppercase tracking-[0.3em] transition duration-300 hover:bg-[#C2B280] hover:text-[#3a251a]"
          >
            Explore All Works ↗
          </Link>

        </div>

      </section>


      {/* ABOUT */}
      <section className="relative border-y border-[#C2B280]/10 bg-[#3a251a]/20 px-6 py-28 md:px-12 lg:px-20">

        <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

          <div className="relative mx-auto w-full max-w-md">

            <div className="aspect-[4/5] rotate-[-3deg] overflow-hidden rounded-2xl border border-[#C2B280]/20 bg-[#17110e]">

              <img
                src="/image/Gemini_Generated_Image_it36n7it36n7it36.png"
                alt="About Melati"
                className="h-full w-full object-cover"
              />

            </div>

            <span className="absolute -bottom-8 -right-4 rotate-[8deg] font-serif text-3xl italic text-[#C2B280]">
              that's me!
            </span>

          </div>


          <div>

            <p className="mb-5 text-[10px] uppercase tracking-[0.35em] text-[#C2B280]">
              02 — Behind the screen
            </p>

            <h2 className="font-serif text-5xl italic leading-tight md:text-7xl">
              A person with
              <br />
              <span className="text-[#C2B280]">
                too many ideas.
              </span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-8 text-[#E4CDAF]/65">

              <p>
                Hi! I'm Melati, a creative enthusiast who enjoys
                exploring the world of design, video editing,
                and digital storytelling.
              </p>

              <p>
                I started creating things simply because I
                enjoyed it. From random fan edits to graphic
                experiments, every project has become a little
                part of my creative journey.
              </p>

              <p>
                I'm always curious, always learning, and
                always looking for another idea to bring to life.
              </p>

            </div>

            <Link
              href="/about"
              className="mt-9 inline-block border-b border-[#C2B280]/50 pb-2 text-[10px] uppercase tracking-[0.25em] text-[#C2B280] transition hover:text-[#F3E8D6]"
            >
              More about me ↗
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
