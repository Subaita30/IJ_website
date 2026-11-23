
import "../index.css";

// Replace this with the actual hero photograph from your assets
// import photoStoryHero from "../assets/photoStoryHero.jpg";

const PhotoStory = () => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752]">

      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden px-5 pb-12 pt-20 sm:px-8 sm:pb-16 sm:pt-24 lg:px-12 lg:pb-20 lg:pt-28">

        {/* BACKGROUND GRADIENTS */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#6E94C4]/15 blur-[120px]" />

          <div className="absolute bottom-0 right-[-10%] h-[350px] w-[450px] rounded-full bg-[#D2223E]/[0.07] blur-[110px]" />
        </div>

        <div className="mx-auto w-full max-w-[1400px]">

          {/* HERO TEXT */}
          <div className="mx-auto max-w-[1000px] text-center">

            {/* EYEBROW */}
            <div className="mb-6 flex items-center justify-center gap-3 sm:mb-8">
              <span className="h-px w-8 bg-[#D2223E] sm:w-12" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#223752]/65 sm:text-xs sm:tracking-[0.35em]">
                The Journey · Through The Years
              </p>

              <span className="h-px w-8 bg-[#D2223E] sm:w-12" />
            </div>

            {/* HEADING */}
            <h1 className="text-[clamp(2.8rem,7vw,6.8rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.055em] text-[#223752]">
              A LIFE IN
              <span className="mt-2 block text-[#D2223E]">
                MOMENTS.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-7 max-w-[760px] text-sm leading-7 text-[#223752]/75 sm:mt-9 sm:text-base sm:leading-8 lg:text-lg">
              Every photograph tells a part of my story. Explore the moments,
              experiences, passions, and milestones that have shaped who I am
              today and discover how I've grown over the past 10+ years.
            </p>

          </div>

          {/* FEATURED IMAGE */}
          <div className="relative mx-auto mt-12 max-w-[1250px] sm:mt-16 lg:mt-20">

            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl sm:aspect-[16/7] sm:rounded-3xl">

              <img
                // src={photoStoryHero}
                alt="A memorable moment from Imtiaj Jehad's journey"
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.025]"
              />

              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#10243B]/70 via-transparent to-[#10243B]/10" />

              {/* IMAGE LABELS */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:p-10">

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 sm:text-xs">
                    A Personal Collection
                  </p>

                  <h2 className="mt-2 text-xl font-semibold tracking-wide text-white sm:text-2xl lg:text-3xl">
                    Moments That Made Me
                  </h2>
                </div>

                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/75 sm:text-xs">
                  Memories · Experiences · Growth
                </p>

              </div>
            </div>

            {/* IMAGE DECORATIVE ACCENT */}
            <div className="absolute -bottom-2 -right-2 -z-10 h-full w-full rounded-2xl border border-[#D2223E]/20 sm:-bottom-3 sm:-right-3 sm:rounded-3xl" />

          </div>

          {/* BOTTOM LABEL */}
          <div className="mt-8 flex items-center justify-between border-t border-[#223752]/10 pt-5 sm:mt-10 sm:pt-6">
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#223752]/55 sm:text-xs sm:tracking-[0.3em]">
              Personal Archive
            </p>

            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#D2223E] sm:text-xs sm:tracking-[0.3em]">
              10+ Years Of Stories
            </p>
          </div>

        </div>
      </section>

    </main>
  );
};

export default PhotoStory;
