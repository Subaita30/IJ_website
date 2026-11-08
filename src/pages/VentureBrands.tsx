
import { motion } from "motion/react";
import teamctg from "../assets/teamctg.jpg";
import IJ_brand from "../assets/IJ-brand.jpg";
import WFA from "../assets/WFA.jpg";
import leadmarketing from "../assets/leadmarketing.jpg";
import lead from "../assets/10lead.png";
import Lead_Events from "../assets/Lead-Events.jpg";
import thetrainer from "../assets/thetrainer.jpg";
import text_com from "../assets/text.com-logo.png";
import newogo from "../assets/newogo.jpg";
import leadStudio from "../assets/leadStudio.jpg";
import SYC from "../assets/SYC.jpg";
import leadlife from "../assets/leadlife.jpg";

// Replace these image paths with your actual brand logos.
const ongoingBrands = [
  teamctg,
  IJ_brand,
  WFA,
  leadmarketing,
  lead,
  Lead_Events,
];

const pausedBrands = [
  thetrainer,
  text_com,
  newogo,
  leadStudio,
  SYC,
  leadlife,
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const VentureBrands = () => {
  return (
    <section className="bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

      <div className="mx-auto w-full max-w-[1400px]">

        {/* SUCCESSFULLY ONGOING VENTURES */}
        <div className="mb-16 sm:mb-20">

          {/* HEADING */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-2xl font-black tracking-tight text-[#223752] sm:text-3xl lg:text-4xl">
              My <span className="text-[#D2223E]">Successfully</span> Ongoing{" "}
              <span className="text-[#D2223E]">Ventures</span>
            </h2>

            <div className="mt-4 h-[3px] w-20 bg-[#D2223E]" />
          </div>

          {/* BRAND GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5"
          >
            {ongoingBrands.map((brand, index) => (
              <motion.div
                key={brand}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group flex h-[150px] items-center justify-center overflow-hidden rounded-2xl border border-[#223752]/10 bg-white p-1 shadow-sm transition-all duration-300 hover:shadow-xl sm:h-[180px] sm:p-3 lg:h-[200px]"
              >
                <img
                  src={brand}
                  alt={`Ongoing venture ${index + 1}`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

        </div>

        {/* VENTURES ON PAUSE */}
        <div>

          {/* HEADING */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-2xl font-black tracking-tight text-[#223752] sm:text-3xl lg:text-4xl">
              Ventures on{" "}
              <span className="text-[#D2223E]">Pause</span>
            </h2>

            <div className="mt-4 h-[3px] w-20 bg-[#D2223E]" />
          </div>

          {/* BRAND GRID */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5"
          >
            {pausedBrands.map((brand, index) => (
              <motion.div
                key={brand}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group flex h-[150px] items-center justify-center overflow-hidden rounded-2xl border border-[#223752]/10 bg-white p-1 shadow-sm transition-all duration-300 hover:shadow-xl sm:h-[180px] sm:p-3 lg:h-[200px]"
              >
                <img
                  src={brand}
                  alt={`Paused venture ${index + 1}`}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default VentureBrands;
