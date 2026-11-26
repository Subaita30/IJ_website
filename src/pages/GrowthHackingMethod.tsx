
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import ghBG from "../assets/ghBG.jpg";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

const growthSteps = [
  {
    number: "01",
    title: "Understand",
    subtitle: "Your Vision and Goal",
    description:
      "I will start with a consultation call with you to clearly understand your vision and goals in detail.",
  },
  {
    number: "02",
    title: "Audit",
    subtitle: "The Existing Model/Method",
    description:
      "I will review and audit the current processes to evaluate what's working and how they are performing.",
  },
  {
    number: "03",
    title: "Build",
    subtitle: "The Strategy",
    description:
      "I will develop a strategy based on your vision, incorporating the strengths of the existing method.",
  },
  {
    number: "04",
    title: "Align",
    subtitle: "The Team",
    description:
      "I will conduct a session to ensure all team members are aligned and working together as a cohesive unit to achieve the goal.",
  },
  {
    number: "05",
    title: "Execute",
    subtitle: "The Show",
    description:
      "Finally, we will execute the plan to deliver extraordinary results.",
  },
];

type GrowthStep = (typeof growthSteps)[number];

type GrowthCardProps = {
  stage: GrowthStep;
  index: number;
  scrollProgress: MotionValue<number>;
  isDesktop: boolean;
  isActive: boolean;

  cardsRef: RefObject<(HTMLElement | null)[]>;
};

const GrowthCard = ({
  stage,
  index,
  scrollProgress,
  isDesktop,
  isActive,
  cardsRef,
}: GrowthCardProps) => {
  // Alternate the initial vertical positions.
  // Cards 1, 3, 5 start higher.
  // Cards 2, 4 start lower.
  const startY = index % 2 === 0 ? -65 : 65;

  // Move every card toward the same horizontal line.
  const y = useTransform(scrollProgress, (progress) =>
    isDesktop ? startY * (1 - progress) : 0,
  );

  return (
    <motion.article
      ref={(element) => {
        cardsRef.current[index] = element;
      }}
      style={{ y }}
      className={`group relative flex h-[320px] flex-col overflow-hidden rounded-2xl border p-5 shadow-lg backdrop-blur-md transition-colors duration-300 sm:h-[300px] sm:p-6 lg:h-[350px] lg:p-6 ${
        isActive
          ? "border-[#D2223E]/70 bg-[#D2223E]/20"
          : "border-white/25 bg-white/10"
      } lg:hover:border-[#D2223E]/70 lg:hover:bg-[#D2223E]/20`}
    >
      {/* CARD NUMBER */}
      <div className="mb-8 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-[0.2em] text-[#D2223E]">
          {stage.number}
        </span>
      </div>

      {/* CARD HEADING */}
      <h3 className="text-2xl font-black uppercase tracking-tight text-[#D2223E] sm:text-3xl">
        {stage.title}
      </h3>

      {/* CARD subtitle */}
      <h3 className="text-lg font-black tracking-tight text-[#223752] sm:text-xl">
        {stage.subtitle}
      </h3>

      {/* CARD DESCRIPTION */}
      <p className="mt-5 text-sm leading-7 text-black sm:text-base sm:leading-8">
        {stage.description}
      </p>

      {/* BOTTOM ACCENT */}
      <div className="mt-auto h-[3px] w-12 rounded-full bg-[#D2223E] transition-all duration-300 group-hover:w-full" />
    </motion.article>
  );
};

const GrowthHackingMethod = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  const [isDesktop, setIsDesktop] = useState(false);

  const [activeMobileCard, setActiveMobileCard] = useState<number | null>(null);

  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  // Detect desktop screen size.
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const updateScreenSize = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateScreenSize();

    mediaQuery.addEventListener("change", updateScreenSize);

    return () => {
      mediaQuery.removeEventListener("change", updateScreenSize);
    };
  }, []);

  // Activate mobile cards when they reach 40% from the bottom.
  useEffect(() => {
    if (isDesktop) return;

    const handleScroll = () => {
      const triggerPosition = window.innerHeight * 0.6;

      let activeIndex: number | null = null;

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const rect = card.getBoundingClientRect();

        if (rect.top <= triggerPosition && rect.bottom >= triggerPosition) {
          activeIndex = index;
        }
      });

      setActiveMobileCard(activeIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isDesktop]);

  // Track the section's scroll progress.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.90", "end 0.80"],
  });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#88a8cc] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32"
      style={{
        backgroundImage: `url(${ghBG})`,

        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* BACKGROUND OVERLAY */}
      <div className="absolute inset-0 bg-[#88a8cc]/60" />

      {/* SECTION CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-[1350px]">
        {/* CENTERED HEADER */}
        <div className="mx-auto mb-14 max-w-[750px] w-full text-center sm:mb-20">
          <h2 className="relative -translate-y-3 whitespace-nowrap text-3xl font-black leading-tight tracking-tight text-[#223752] sm:-translate-y-4 sm:text-4xl lg:-translate-y-9 lg:text-5xl">
            <span className="text-[#D2223E]">Growth</span> Hacking{" "}
            <span className="text-[#D2223E]">Method</span>
          </h2>
          <p className="relative -translate-y-2 mt-5 text-base leading-7 text-[#223752]/75 sm:-translate-y-7 sm:text-lg sm:leading-8">
            Here is how I will crack growth for you.
          </p>

          <div className="mx-auto mt-1 h-[3px] w-20 bg-[#D2223E]" />
        </div>

        {/* FIVE GROWTH PROCESS CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {growthSteps.map((stage, index) => (
            <GrowthCard
              key={stage.number}
              stage={stage}
              index={index}
              scrollProgress={scrollYProgress}
              isDesktop={isDesktop}
              isActive={activeMobileCard === index}
              cardsRef={cardsRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GrowthHackingMethod;
