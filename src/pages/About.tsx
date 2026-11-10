import "../index.css";
import { useRef } from "react";
import FloatingButtons from "../components/FloatingButtons";
import AsSeenOn from "./AsSeenOn";
import HighlightsOf10years from "./HighlightsOf10years";
import TenYearsJourney from "./TenYearsJourney";
import VentureBrands from "./VentureBrands";
// import GrowthHackingMethod from "./GrowthHackingMethod";


import { Link } from "react-router-dom";
import ij7 from "../assets/ij7.png";
import ij_about from "../assets/ij_about.jpg";

function About() {
  const aboutCtaRef = useRef<HTMLElement | null>(null);
  return (
   <main className="relative text-[#223752]">

      {/* ABOUT HERO SECTION */}
      
      <section className="relative z-10 px-5 pt-12 pb-6 sm:px-8 sm:pt-16 sm:pb-8 lg:px-12 lg:pt-20 lg:pb-10">


        {/* Main Container */}
        <div className="mx-auto grid w-full max-w-[1200px] items-center gap-10 md:grid-cols-2 lg:gap-16">

          
        {/* LEFT SIDE: HEADING + DESCRIPTION + BUTTONS */}
        <div className="flex flex-col items-start lg:-translate-y-10">

        {/* HEADING */}
        <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">

            More Than{" "}
            <span className="text-[#D2223E]">
            Marketing,
            </span>

            <br />

            <span className="text-[#223752]">
            A Mindset for{" "}
            <span className="text-[#D2223E]">
                Growth.
            </span>
            </span>

        </h1>

        {/* DESCRIPTION */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#223752]/75 sm:text-lg">
            I believe every great brand begins with the right mindset and grows through 
            creativity, strategy, and innovation.
        </p>

        {/* BUTTONS */}
        <div className="mt-7 flex flex-wrap items-center gap-3">

            {/* SERVICES BUTTON */}
            <Link
            to="/services"
            className="rounded-full border border-[#223752]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[#223752] transition duration-300 hover:bg-[#223752] hover:text-white sm:text-base"
            >
            Services
            </Link>

            {/* LET'S TALK BUTTON */}
            <Link
            to="/contact"
            className="rounded-full border border-[#223752]/25 bg-transparent px-6 py-3 text-sm font-semibold text-[#223752] transition duration-300 hover:border-[#D2223E] hover:bg-[#D2223E] hover:text-white sm:text-base"
            >
            Let's Talk
            </Link>

        </div>

        </div>



        {/* RIGHT SIDE: IMAGE */}
<div className="relative mx-auto w-full max-w-[520px] md:mx-0 md:ml-auto lg:-translate-y-10">

  {/* Image */}
  <div className="relative h-[380px] w-full overflow-hidden sm:h-[480px] lg:h-[600px]">

    <img
      src={ij7}
      alt="Imtiaj Jehad"
      className="
        absolute inset-0
        h-full w-full
        object-cover object-center
        [mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]
        [-webkit-mask-image:linear-gradient(to_bottom,#000_0%,#000_65%,transparent_100%)]
      "
    />

  </div>

</div>
        </div>

        
      </section>

      {/* AS SEEN ON SECTION */}
      <AsSeenOn />

      <FloatingButtons ctaRef={aboutCtaRef} />

      <HighlightsOf10years />

      
      {/* MY JOURNEY SECTION */}
      <section className="bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1300px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT SIDE - IMAGE */}
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={ij_about}
              alt="Imtiaj Jehad working at his office"
              className="h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[620px]"
            />
          </div>

          {/* RIGHT SIDE - CONTENT */}
          <div className="flex flex-col">

            

      {/* brief of 10 years journey*/}
      <h2 className="text-base font-normal leading-7 text-[#223752] sm:text-2xl sm:leading-8">

        <span className="cardText inline font-style:italic text-3xl font-bold leading-tight text-[#D2223E] sm:text-4xl lg:text-5xl">
          The Journey of the last 10 years
        </span>

        {" "}
        made me who I am today - a creative,
        result-driven, marketing professional.

      </h2>



            {/* FOUR POINTS */}
            <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
              {[
                "Ideas are buzzing in my head all day long.",
                "I dream, breathe, and live marketing.",
                "I love connecting with people.",
                "I love entertaining people with the brands I work with, delivering what they want to connect with.",
              ].map((point, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3"
                >
                  {/* RED ARROW */}
                  <span className="mt-1 shrink-0 text-lg text-[#D2223E] transition-transform duration-300 group-hover:translate-x-1">
                    ↳
                  </span>

                  {/* POINT TEXT */}
                  <p className="text-base leading-7 text-[#364153] sm:text-lg sm:leading-8">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            {/* FINAL PARAGRAPH */}
            <p className="mt-8 border-t border-[#223752]/15 pt-6 text-base text-justify font-medium leading-8 text-[#223752] sm:mt-10 sm:text-xl sm:leading-9">
              Marketing is not just what I do, it’s what I live and breathe.
              I dream in campaigns, strategize in my sleep, and wake up
              ready to turn ideas into impact.
            </p>

          </div>
        </div>
      </section>

      <TenYearsJourney />

      <VentureBrands />
     

    </main>
  );
}

export default About;
