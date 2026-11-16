
import { Link } from "react-router-dom";
// import ConsultService from "./consultService";

import ij10 from "../assets/ij10.png";


import consultation from "../assets/consultation.jpg";
import strategy from "../assets/strategy.jpg";
import digitalMarketing from "../assets/digitalMarketing.png";
import development from "../assets/development.png";
import visual from "../assets/visual.png";
import event from "../assets/event.jpg";





const Services = () => {

const servicesOverview = [
  {
    title: "One-on-One Consultation",
    description:
      "I help entrepreneurs, businesses, and nonprofits streamline their marketing efforts for business growth.",
    image: consultation,
    cardStyle: "bg-[#B51F37]",
  },
  {
    title: "Strategic Planning",
    description:
      "At Lead Bangladesh, we understand that a well-defined strategy is the foundation of any successful business.",
    image: strategy,
    cardStyle: "bg-[#32677A]",
  },
  {
    title: "Digital Marketing",
    description:
      "We offer comprehensive digital marketing solutions tailored to help businesses thrive in the digital world.",
    image: digitalMarketing,
    cardStyle: "bg-[#223752]",
  },
  {
    title: "App & Web Development",
    description:
      "We specialize in crafting intuitive, engaging, and user-friendly apps and websites that elevate your brand’s digital presence.",
    image: development,
    cardStyle: "bg-[#223752]",
  },
  {
    title: "Visual Production",
    description:
      "We specialize in creating high-impact visual content that brings your brand’s story to life.",
    image: visual,
    cardStyle: "bg-[#32677A]",
  },
  {
    title: "Event & Activation",
    description:
      "Our event and activation service is designed to create impactful engagements that connect with your audience.",
    image: event,
    cardStyle: "bg-[#B51F37]",
  },
];
  return (
    <main className="min-h-screen bg-[#F9FAFB] text-[#223752]">

      {/* SERVICES HERO */}
      <section className="mx-auto w-full max-w-[1440px] px-5 pt-5 sm:px-8 lg:px-10 lg:pt-8">

        <div className="grid grid-cols-1 items-center gap-10 rounded-[28px] bg-[#F1F2F4] px-6 py-6 sm:px-10 sm:py-12 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-8">

          {/* LEFT SIDE: CONTENT */}
          <div className="flex flex-col items-start">

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-[0.px] sm:text-5xl lg:text-6xl">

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


{/* SERVICES OVERVIEW */}
<section
  
  id="services-overview"
  className="relative mx-auto w-full max-w-[1440px] px-5 py-20 pt-10 sm:px-8 sm:py-24 lg:px-10 lg:py-28"

>
 

  {/* SECTION HEADING */}
<div className="mx-auto mb-12 flex max-w-4xl flex-col items-center text-center sm:mb-16">

  <h2 className="text-4xl font-black leading-[1.1] tracking-tight text-[#223752] sm:text-5xl lg:text-6xl">
    Services That
    <br/>
    <span className="text-[#D2223E]"> Move You Forward.</span>
  </h2>

  <p className="mt-5 max-w-md text-base leading-7 text-[#223752]/70 sm:text-lg">
    Solutions for business growth
  </p>

</div>

  {/* SERVICE CARDS */}
<div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

  {servicesOverview.map((service) => (
    <div
      key={service.title}
      className={`group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl p-5 text-white sm:min-h-[300px] sm:p-8 lg:min-h-[320px] ${service.cardStyle}`}
    >

     {/* PENTAGON-SHAPED IMAGE — UPPER RIGHT */}
<div
  className="absolute -right-1 -top-1 h-[65%] w-[58%] overflow-hidden"
  style={{
    clipPath:
      "polygon(28% 0, 100% 0, 100% 75%, 55% 100%, 0 45%)",
  }}
>
  <img
    src={service.image}
    alt=""
    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
  />
</div>
      {/* SERVICE TITLE */}
      <div className="relative z-10 w-[40%] max-w-[220px] min-h-[100px]">
        <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-2xl lg:text-[30px]">
          {service.title}
        </h3>
      </div>

      {/* SERVICE DESCRIPTION */}
      <p className="relative z-10 mt-12 max-w-[65%] text-sm leading-6 text-white/90 sm:text-[16px] sm:leading-7">
        {service.description}
      </p>

    </div>
  ))}

</div>
</section>

{/* <ConsultService/> */}

    </main>
  );
};

export default Services;
