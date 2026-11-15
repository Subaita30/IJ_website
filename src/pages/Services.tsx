
import { Link } from "react-router-dom";
import ij10 from "../assets/ij10.png";

const Services = () => {
  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#223752]">

      {/* SERVICES HERO */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pt-5 sm:px-8 lg:px-10 lg:pt-8">

        <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F1F2F4] px-6 py-6 sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-8">

          {/* LEFT SIDE: CONTENT */}
          <div className="flex flex-col items-start">

            {/* Heading */}
            <h1 className="text-[36px] font-extrabold leading-[0.91] tracking-[-0.01em] sm:text-6xl lg:text-[60px] xl:text-[60px]">

              ONE VISION.
              <br />

              MULTIPLE
              <br />

              <span className="text-[#D2223E]">
                SOLUTIONS.
              </span>

              <br />

              LASTING GROWTH.

            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[540px] text-base leading-7 text-[#223752]/80 sm:text-lg sm:leading-8 lg:mt-9">

              From strategic planning and creative marketing to technology and business development, I bring together the right expertise to help businesses move forward.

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
          <div className="relative mx-auto w-full max-w-[600px] lg:ml-auto">

            <div className="relative aspect-[4/4.3] overflow-hidden rounded-[22px] sm:aspect-[4/3.5]">

              <img
                src={ij10}
                alt="Imtiaj Jehad"
                className="h-full w-full object-cover object-center"
              />

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Services;
