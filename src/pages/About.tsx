
import "../index.css";
import AsSeenOn from "./AsSeenOn";
import HighlightsOf10years from "./HighlightsOf10years";
import { Link } from "react-router-dom";
import ij7 from "../assets/ij7.png";

function About() {
  return (
   <main className="relative text-[#223752]">

      {/* ABOUT HERO SECTION */}
      
      <section className="relative px-5 pt-12 pb-6 sm:px-8 sm:pt-16 sm:pb-8 lg:px-12 lg:pt-20 lg:pb-10">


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
            <div className="relative overflow-hidden rounded-2xl">

              <img
                src={ij7}
                alt="Imtiaj Jehad"
                className="h-[380px] w-full object-cover object-center sm:h-[480px] lg:h-[600px]"
              />

            </div>

          </div>

        </div>

      </section>

      {/* AS SEEN ON SECTION */}
      <AsSeenOn />

      <HighlightsOf10years />

    </main>
  );
}

export default About;
