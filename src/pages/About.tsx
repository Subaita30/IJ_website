import "../index.css";
import { useRef } from "react";
import FloatingButtons from "../components/FloatingButtons";
import BrandsMarquee from "../components/BrandsMarquee";
import Footer from "../components/Footer";
import AsSeenOn from "./AsSeenOn";
import HighlightsOf10years from "./HighlightsOf10years";
import TenYearsJourney from "./TenYearsJourney";
import VentureBrands from "./VentureBrands";
import GrowthHackingMethod from "./GrowthHackingMethod";
import SuccessStories from "../components/SuccessStories";
import Container from "../components/Container";

import { Link } from "react-router-dom";
import ij41 from "../assets/ij41.png";
import ij8 from "../assets/ij8.jpg";
import ij9_2 from "../assets/ij9_2.png";
import ij_about2 from "../assets/ij_about2.jpg";
import CSbg from "../assets/CSbg.avif";

import { Users, TrendingUp, Building2 } from "lucide-react";
import group3 from "../assets/group3.jpeg";

function About() {
  const aboutHeroRef = useRef<HTMLElement | null>(null);
  const aboutCtaRef = useRef<HTMLElement | null>(null);
  return (
    <main className="relative text-[#223752]">
      {/* ABOUT HERO SECTION */}

      <section
        ref={aboutHeroRef}
        className="relative z-10 px-5 pt-12 pb-6 sm:px-8 sm:pt-16 sm:pb-8 lg:px-12 lg:pt-20 lg:pb-10"
      >
        {/* Main Container */}
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 md:grid-cols-2 lg:gap-16">
          {/* LEFT SIDE: HEADING + DESCRIPTION + BUTTONS */}
          <div className="flex flex-col items-start lg:-translate-y-10">
            {/* HEADING */}
            <h1 className="text-4xl uppercase font-extrabold lg:font-black leading-[1.1] sm:text-5xl lg:text-6xl">
              More Than <span className="text-[#D2223E]">Marketing,</span>
              <br />
              <span className="text-[#223752]">
                A Mindset for <span className="text-[#D2223E]">Growth.</span>
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#223752]/75 sm:text-lg">
              I believe every great brand begins with the right mindset and
              grows through creativity, strategy, and innovation.
            </p>

            {/* BUTTONS */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              {/* SERVICES BUTTON */}
              <Link
                to="/services"
                className="rounded-full border border-[#223752] bg-transparent px-6 py-3 text-sm font-semibold text-[#223752] transition duration-300 hover:bg-[#223752] hover:text-white sm:text-base"
              >
                Services
              </Link>

              {/* LET'S TALK BUTTON */}
              <Link
                to="/contact"
                className="rounded-full border border-[#D2223E] bg-[#D2223E]/25 px-6 py-3 text-sm font-semibold text-[#D2223E] transition duration-300 hover:border-[#D2223E] hover:bg-[#D2223E] hover:text-white sm:text-base"
              >
                Let's Talk
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: IMAGE */}
          <div className="relative mx-auto w-full max-w-[520px] md:mx-0 md:ml-auto md:-translate-x-8 lg:-translate-y-10">
            {/* Image */}
            <div className="relative h-[380px] w-full overflow-hidden sm:h-[480px] lg:h-[600px]">
              <img
                src={ij41}
                alt="Imtiaj Jehad"
                className="
                  absolute inset-0
                  h-full w-full
                  object-contain object-center
                  [mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]
                  [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]
                "
              />
            </div>
          </div>
        </div>
      </section>

      <FloatingButtons heroRef={aboutHeroRef} ctaRef={aboutCtaRef} />

      {/* AS SEEN ON SECTION */}
      <AsSeenOn />

      <FloatingButtons ctaRef={aboutCtaRef} />

      <HighlightsOf10years />

      {/* MY JOURNEY SECTION */}
      <section className="bg-[#F9FAFB] py-16 sm:py-20 lg:py-24">
        <Container className="py-5 lg:py-8">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* LEFT SIDE - IMAGE */}
            {/* LEFT SIDE - IMAGE */}
            <div className="relative overflow-hidden rounded-2xl">
              <img
                src={ij_about2}
                alt="Imtiaj Jehad working at his office"
                className="h-full w-full rounded-2xl object-contain object-center"
              />
            </div>

            {/* RIGHT SIDE - CONTENT */}
            <div className="flex flex-col">
              {/* brief of 10 years journey*/}
              <h2 className="text-lg font-normal leading-7 text-[#223752] sm:text-xl sm:leading-8">
                <span className="cardText inline text-3xl font-black leading-tight text-[#D2223E] sm:text-4xl lg:text-5xl">
                  The Journey of the last 12 years
                </span>{" "}
                made me who I am today - a creative, result-driven, marketing
                professional.
              </h2>

              {/* FOUR POINTS */}
              <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
                {[
                  "Ideas are buzzing in my head all day long.",
                  "I dream, breathe, and live marketing.",
                  "I love connecting with people.",
                  "I love entertaining people with the brands I work with, delivering what they want to connect with.",
                ].map((point, index) => (
                  <div key={index} className="group flex items-start gap-3">
                    {/* RED ARROW */}
                    <span className="mt-1 shrink-0 text-xl font-black text-[#D2223E] transition-transform duration-300 group-hover:translate-x-1">
                      ➜
                    </span>

                    {/* POINT TEXT */}
                    <p className="text-base leading-7 text-[#364153] sm:text-lg sm:leading-8">
                      {point}
                    </p>
                  </div>
                ))}
              </div>

              {/* FINAL PARAGRAPH */}
              <p className="mt-8 border-t border-[#223752]/15 pt-6 text-base text-justify font-medium leading-7 text-[#223752] sm:mt-10 sm:text-xl sm:leading-8">
                Marketing is not just what I do, it’s what I live and breathe. I
                dream in campaigns, strategize in my sleep, and wake up ready to
                turn ideas into impact.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <TenYearsJourney />

      <VentureBrands />

      {/* TEAM SECTION */}
      <section className="relative overflow-hidden bg-transparent py-10 lg:py-15">
        <Container className="py-5 lg:py-8">
          <div className="mx-auto grid max-w-[1400px] items-center gap-10 lg:grid-cols-2">
            {/* LEFT - GROUP PHOTO */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-xl border-[4px] border-[#223752]/10">
                <img
                  src={group3}
                  alt="Imtiaj Jehad's team"
                  className="h-[200px] w-full sm:h-[430px] object-cover lg:h-[470px]"
                />

                {/* Subtle image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#223752]/20 via-transparent to-transparent" />
              </div>

              {/* Decorative accent */}
              <div className="absolute -bottom-4 -left-4 -z-10 h-28 w-28 rounded-full bg-[#D2223E]/10 blur-2xl" />
            </div>

            {/* RIGHT - CONTENT */}
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-3xl font-extrabold leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
                Great Results Are
                <span className="text-[#D2223E]"> Never Built Alone.</span>
              </h2>

              <p className="mb-8 max-w-xl text-base leading-8 text-justify text-[#223752]/75 sm:text-lg">
                Behind every successful brand, creative idea, and growing
                business is a team of passionate people working together to make
                things happen. It's the collaboration, creativity, and shared
                ambition that turn great ideas into meaningful results.
              </p>

              {/* TEAM HIGHLIGHTS */}
              <div className="mb-9 flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D2223E]/10">
                    <Users size={21} className="text-[#D2223E]" />
                  </div>
                  <span className="font-semibold text-[#223752]">
                    Creative Minds.
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D2223E]/10">
                    <TrendingUp size={21} className="text-[#D2223E]" />
                  </div>
                  <span className="font-semibold text-[#223752]">
                    Collaborative Execution.
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D2223E]/10">
                    <Building2 size={21} className="text-[#D2223E]" />
                  </div>
                  <span className="font-semibold text-[#223752]">
                    Shared Ambition.
                  </span>
                </div>
              </div>

              {/* CTA */}
              <div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-full bg-[#D2223E] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#223752] hover:shadow-lg"
                >
                  Let's Work Together
                  <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <GrowthHackingMethod />

      {/* work philosophy*/}
      <section className="bg-[#F9FAFB] pt-16 pb-6 sm:py-20 lg:py-24">
        <Container className="py-5 lg:py-8">
          <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
            {/* LEFT SIDE - IMAGE */}
            <div className="relative mx-auto w-full max-w-[650px] lg:mx-0">
              <div className="relative overflow-hidden rounded-xl shadow-xl">
                <img
                  src={ij8}
                  alt="Imtiaj Jehad's work philosophy"
                  className="h-[380px] w-full object-cover object-center sm:h-[480px] lg:h-[580px]"
                  loading="lazy"
                />

                {/* Subtle bottom overlay */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#223752]/30 to-transparent" />
              </div>

              {/* Decorative accent */}
              <div className="absolute -bottom-3 -left-3 -z-10 h-28 w-28 rounded-bl-2xl border-b-4 border-l-4 border-[#D2223E] sm:-bottom-4 sm:-left-4" />
            </div>

            {/* RIGHT SIDE - PHILOSOPHY */}
            <div className="flex flex-col justify-center">
              {/* MAIN HEADING */}
              <h2 className="text-3xl font-black leading-tight tracking-tight text-[#223752] sm:text-4xl lg:text-5xl">
                Smart Work
                <span className="block text-[#D2223E]">Meaningful Growth</span>
              </h2>

              {/* QUOTE */}
              <blockquote className="mt-7 border-l-4 border-[#D2223E] bg-white px-5 py-5 shadow-sm sm:px-6">
                <p className="text-lg font-bold leading-8 text-[#223752] sm:text-xl sm:leading-9">
                  I believe in smart work, and my philosophy is,
                  <span className="text-[#D2223E]">
                    {" "}
                    “Earn based on your expense, not the other way round.”
                  </span>
                </p>
              </blockquote>

              {/* DESCRIPTION */}
              <div className="mt-7 space-y-5 text-sm leading-7 text-justify text-[#526174] sm:text-base sm:leading-6">
                <p>
                  First, you must believe in the importance of working
                  effectively to achieve results. Second, you need to have a
                  clear goal that you want to reach. It’s essential to
                  understand the level you aspire to achieve and calculate the
                  expenses required to maintain that lifestyle. Once you’ve done
                  that, you can make plans and work dedicatedly to earn and
                  sustain it.
                </p>

                <p>
                  There are two ways to approach life. You can settle for what
                  you earn and adjust your lifestyle to fit within that limit.
                  Or, you can envision the lifestyle you desire, estimate the
                  expenses it requires, and work toward earning that amount to
                  make it a reality.
                </p>
              </div>

              {/* FINAL STATEMENT */}
              <div className="mt-7">
                <p className="text-lg font-black text-[#223752] sm:text-xl">
                  The choice is yours:
                  <span className="ml-2 text-[#D2223E]">Adjust or Aspire.</span>
                </p>

                <div className="mt-4 h-[3px] w-20 bg-[#D2223E]" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Brands Marquee Section */}
      <BrandsMarquee />

      <div className="mt-10 sm:mt-0">
        <SuccessStories />
      </div>

      {/* CTA SECTION */}
      <section
        ref={aboutCtaRef}
        className="bg-[#F9FAFB] py-14 sm:py-20 lg:py-24"
      >
        <Container className="py-5 lg:py-8">
          <div
            className="
      relative mx-auto grid w-full max-w-[1300px]
      min-h-[560px] grid-cols-1 items-center
      overflow-hidden rounded-xl
      border border-white/20
      bg-[#132641] md:bg-gradient-to-br md:from-[#375476] md:via-[#365072] md:to-[#132641]
      shadow-[0_20px_35px_rgba(34,55,82,0.20),0_35px_80px_rgba(34,55,82,0.30),0_0_25px_rgba(210,34,62,0.12)]
      md:grid-cols-2
      lg:min-h-[620px]
    "
          >
            {/* MOBILE BACKGROUND IMAGE */}
            <div
              className="absolute inset-0 bg-cover bg-center md:hidden"
              style={{ backgroundImage: `url(${CSbg})` }}
            />

            {/* MOBILE DARK OVERLAY */}
            <div className="absolute inset-0 bg-[#132641]/75 md:hidden" />
            {/* BACKGROUND GLOW */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-xl bg-[#D2223E]/20 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 left-0 h-[400px] w-[400px] rounded-full bg-[#5B9BD5]/20 blur-[110px]"
            />

            {/* LEFT SIDE - CONTENT */}
            <div className="relative z-10 flex flex-col items-start px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 lg:pl-32">
              {/* HEADING */}
              <h2 className="max-w-[650px] text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
                Let's have a chat to{" "}
                <span className="sm:whitespace-nowrap">
                  explore the{" "}
                  <span className="text-[#F05A70]">Opportunities</span>
                </span>
              </h2>

              {/* DESCRIPTION */}
              <p className="mt-7 max-w-[600px] text-sm text-justify leading-7 text-white/75 sm:text-base sm:leading-8">
                I'm not here to convince you to hire me or my agency. I
                genuinely enjoy assisting in the growth of businesses and
                nonprofits. I will share my thoughts and insights on your
                business, and from there, it's entirely up to your situation and
                needs to decide if my support or my agency's services are the
                right fit for you.
              </p>

              {/* BUTTONS */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                {/* SERVICES BUTTON */}
                <Link
                  to="/services"
                  className="
            rounded-full border border-white/40
            bg-white/5 px-7 py-3.5
            text-sm font-semibold text-white
            backdrop-blur-sm
            transition-all duration-300
            hover:border-white hover:bg-white hover:text-[#223752]
            sm:text-base
          "
                >
                  Explore Services
                </Link>

                {/* LET'S TALK BUTTON */}
                <Link
                  to="/contact"
                  className="
            rounded-full border border-[#D2223E]
            bg-[#D2223E] px-7 py-3.5
            text-sm font-bold text-white
            shadow-[0_8px_25px_rgba(210,34,62,0.30)]
            transition-all duration-300
            hover:-translate-y-1 hover:bg-[#B91C35]
            hover:shadow-[0_12px_30px_rgba(210,34,62,0.40)]
            sm:text-base
          "
                >
                  Let's Talk
                </Link>
              </div>
            </div>

            {/* RIGHT SIDE - IMAGE */}
            <div className="relative z-10 mx-auto hidden h-[390px] w-full items-end justify-center md:absolute md:inset-y-0 md:right-0 md:flex md:h-full md:w-[48%]">
              {/* IMAGE BACKGROUND GLOW */}
              <div className="absolute bottom-0 right-[10%] h-[65%] w-[75%] rounded-full bg-[#6FA6D8]/15 blur-[75px]" />

              <img
                src={ij9_2}
                alt="Imtiaj Jehad"
                className="
          relative z-10 h-full w-full
          object-contain object-bottom
          drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)]
        "
                loading="lazy"
              />
            </div>
          </div>
        </Container>
      </section>

      <Footer />
    </main>
  );
}

export default About;
