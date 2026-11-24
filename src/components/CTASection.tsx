
import { Link } from "react-router-dom";
import type { Ref } from "react";

import ctabg5 from "../assets/ctabg5.jpeg";

interface CTASectionProps {
  sectionRef?: Ref<HTMLElement>;
}

const CTASection = ({ sectionRef }: CTASectionProps) => {
  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[600px] w-full items-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src={ctabg5}
        alt="Imtiaj Jehad"
        className="absolute inset-0 h-full w-full object-cover object-[10%_center] sm:object-center"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#10243B]/70" />

      {/* CTA Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] py-20 lg:px-8 xl:px-16">
        <div className="xl:max-w-[650px] lg:max-w-[450px] text-center lg:ml-[8%]">

          {/* First Heading */}
          <h2 className="inline-block border-b-2 border-[#D2223E] px-4 pb-3 text-3xl font-bold leading-tight text-white sm:text-4xl xl:text-5xl">
            Not Sure What To Start?
          </h2>

          {/* Second Heading */}
          <h3 className="mt-3 inline-block bg-[#223752] px-3 py-2 text-xl font-bold leading-tight text-white sm:text-3xl xl:text-4xl">
            Have An Open Discussion!
          </h3>

          {/* Description */}
          <p className="mt-6 text-base text-white sm:text-lg">
            Your Choice, Your Adventure.
          </p>

          {/* CTA Buttons */}
          <div className="mx-auto mt-8 flex w-[65%] max-w-[350px] flex-col justify-center gap-4 sm:mt-12 sm:w-auto sm:max-w-none sm:flex-row">
            <Link
              to="/contact"
              className="flex min-h-[76px] items-center justify-center rounded-xl bg-[#D2223E] px-8 py-4 text-base font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#B91C36] xl:min-w-[300px] xl:text-lg"
            >
              One-on-One Consultation
            </Link>

            <Link
              to="/services"
              className="flex min-h-[76px] items-center justify-center rounded-xl border-2 border-[#D2223E] px-8 py-4 text-base font-bold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#D2223E] xl:min-w-[300px] xl:text-lg"
            >
              View Services
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
};

export default CTASection;
