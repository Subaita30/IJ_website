
import "../index.css";

const CaseStudy = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752]">

      {/* CASE STUDY HERO SECTION */}
      <section className="relative isolate flex min-h-[520px] items-center justify-center overflow-hidden px-5 py-24 sm:px-8 sm:py-28 lg:min-h-[620px] lg:px-12 lg:py-36">

        {/* Subtle Gradient Background */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(110,148,196,0.15),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(210,34,62,0.08),_transparent_55%)]" />

        {/* Hero Content */}
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">

          {/* Heading */}
          <h1 className="max-w-[1000px] text-4xl leading-[1.15] font-extrabold tracking-tight text-[#223752] sm:text-5xl md:text-6xl lg:text-7xl">
            WHERE VISION MEETS
            <span className="text-[#D2223E]"> EXECUTION.</span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[800px] text-sm leading-7 text-[#526174] sm:mt-9 sm:text-base sm:leading-8 lg:text-lg">
            <span className="font-semibold text-[#223752]">
              Strategic Vision, Creative Execution, Lasting Impact
            </span>{" "}
            — discover the thinking behind every successful project. Each case
            study explores real-world challenges, thoughtful strategies,
            innovative solutions, and measurable outcomes. These stories
            reflect the power of creativity, collaboration, and purposeful
            execution, offering valuable insights into how businesses overcome
            obstacles, unlock opportunities, and achieve meaningful,
            sustainable growth.
          </p>

        </div>
      </section>

    </main>
  );
};

export default CaseStudy;
