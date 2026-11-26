import { motion } from "motion/react";
import HLBG from "../assets/HLBG.png";
import Container from "../components/Container";
const achievements = [
  {
    number: "7,000+",
    title: "Impactful Copies",
    description:
      "Wrote 7,000+ impactful copies for brands and marketing campaigns.",
  },
  {
    number: "400+",
    title: "Brands Collaborated",
    description: "Collaborated with brands across diverse industries.",
  },
  {
    number: "50+",
    title: "Films Directed",
    description: "Directed AVs, OVCs, and music films.",
  },
  {
    number: "$6M+",
    title: "Ad Spend Managed",
    description:
      "Managed digital advertising campaigns across Google, Meta, and other platforms.",
  },
  {
    number: "500+",
    title: "Campaigns Executed",
    description:
      "Executed successful marketing campaigns with strategic planning and creativity.",
  },
  {
    number: "5",
    title: "Countries Reached",
    description: "Worked across Bangladesh, Canada, the USA, UAE, and the UK.",
  },
  {
    number: "100+",
    title: "Events Organized",
    description: "Organized events with precision and attention to detail.",
  },
  {
    number: "200+",
    title: "Website Content Projects",
    description:
      "Created engaging content for websites across different industries.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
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

const HighlightsOf10years = () => {
  return (
    <section className="relative overflow-hidden bg-[#223752] px-5 pt-10 pb-16 sm:px-8 sm:pt-14 sm:pb-20 lg:px-12 lg:pt-16 lg:pb-24">
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        aria-hidden="true"
        style={{ backgroundImage: `url(${HLBG})` }}
      />

      {/* BLACK OVERLAY */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
      <Container className="py-5 lg:py-8">
        {/* SECTION CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-[1300px]">
          {/* HEADING */}

          <h2 className="mb-12 -mt-2 text-3xl text-center font-black tracking-tight text-[#223752] sm:text-4xl lg:text-6xl">
            Highlights of the Last{" "}
            <span className="text-[#D2223E] sm:inline">10 Years</span>
          </h2>

          {/* ACHIEVEMENT CARDS */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8"
          >
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.title}
                variants={cardVariants}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.3 },
                }}
                className="group relative flex min-h-[180px] flex-col justify-center overflow-hidden rounded-2xl bg-white/40 p-5 shadow-sm backdrop-blur-lg transition duration-300 hover:-translate-y-1 hover:bg-white/75 hover:shadow-xl sm:p-6"
              >
                {/* NUMBER + TITLE */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {/* CARD NUMBER */}
                  <span className="text-3xl font-black tracking-tight text-[#D2223E] sm:text-4xl lg:text-5xl">
                    {achievement.number}
                  </span>

                  {/* CARD TITLE */}
                  <h3 className="text-xl font-bold text-[#364153] sm:text-lg lg:text-xl">
                    {achievement.title}
                  </h3>
                </div>

                {/* CARD DESCRIPTION */}
                <p className="mt-4 text-sm text-[#364153] leading:5 sm:leading-7 sm:text-lg">
                  {achievement.description}
                </p>

                {/* RED ACCENT */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#D2223E] transition-all duration-500 group-hover:w-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default HighlightsOf10years;
