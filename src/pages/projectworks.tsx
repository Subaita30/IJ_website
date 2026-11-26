import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/Container";

import project1 from "../assets/project1.jpg";
import jeansFellow from "../assets/jeansFellow.jpg";
import BSRM from "../assets/BSRM.jpg";
import gravity from "../assets/gravity.webp";
import AWU from "../assets/AWU.jpg";
import friolento from "../assets/friolento.webp";
import microlife from "../assets/microlife.webp";
import buildTest from "../assets/buildTest.webp";

import CSbg from "../assets/CSbg.avif";

const projects = [
  {
    id: "01",
    image: project1,
    alt: "Roof Guard project",
    size: "project-card-wide",
    position:
      "left-[2%] top-[35%] w-[48%] rotate-[-12deg] sm:left-[3%] sm:top-[35%] sm:w-[35%]",
    delay: "0ms",
  },
  {
    id: "02",
    image: jeansFellow,
    alt: "Billance project",
    size: "project-card-wide",
    position:
      "right-[8%] top-[20%] w-[46%] rotate-[-7deg] sm:left-[36%] sm:top-[23%] sm:w-[42%] sm:rotate-[4deg]",
    delay: "250ms",
  },
  {
    id: "03",
    image: BSRM,
    alt: "Brand growth campaign",
    size: "project-card-wide",
    position:
      "right-[4%] top-[48%] w-[48%] rotate-[7deg] sm:right-[3%] sm:top-[37%] sm:w-[33%]",
    delay: "500ms",
  },
  {
    id: "04",
    image: gravity,
    alt: "Digital marketing project",
    size: "project-card-wide",
    position:
      "left-[7%] top-[5%] w-[48%] rotate-[5deg] sm:left-[17%] sm:top-[7%] sm:w-[25%]",
    delay: "750ms",
  },
  {
    id: "05",
    image: microlife,
    alt: "Creative branding project",
    size: "project-card-wide",
    position:
      "left-[4%] top-[62%] w-[48%] rotate-[-5deg] sm:left-auto sm:right-[14%] sm:top-[9%] sm:w-[23%]",
    delay: "1000ms",
  },
  {
    id: "06",
    image: friolento,
    alt: "Additional marketing project",
    size: "project-card-wide",
    position:
      "left-[2%] top-[35%] w-[48%] rotate-[-12deg] sm:left-[3%] sm:top-[35%] sm:w-[35%]",
    delay: "1250ms",
  },
  {
    id: "07",
    image: AWU,
    alt: "Additional branding project",
    size: "project-card-wide",
    position:
      "right-[8%] top-[20%] w-[46%] rotate-[-7deg] sm:left-[36%] sm:top-[23%] sm:w-[42%]",
    delay: "1500ms",
  },
  {
    id: "08",
    image: buildTest,
    alt: "Additional creative project",
    size: "project-card-wide",
    position:
      "right-[4%] top-[48%] w-[48%] rotate-[7deg] sm:right-[3%] sm:top-[37%] sm:w-[33%]",
    delay: "1750ms",
  },
];

export default function ProjectWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  // AUTOMATIC PROJECT MOVEMENT
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setActiveIndex((current) => (current + 1) % projects.length);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#F9FAFB] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 object-cover bg-cover bg-center bg-no-repeat opacity-[0.20]"
        style={{
          backgroundImage: `url(${CSbg})`,
        }}
      />

      {/* LIGHT BACKGROUND OVERLAY */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#F9FAFB]/40" />
      <Container className="py-5 lg:py-8">
        <div className="mx-auto max-w-[1440px]">
          {/* HEADING */}
          <div
            className={`relative z-10 mx-auto max-w-3xl text-center transition-all duration-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <h2 className="text-4xl font-bold leading-tight text-[#223752] sm:text-5xl lg:text-6xl">
              Real Projects {""}
              <br className="sm:hidden" />{" "}
              <span className="text-[#D2223E]">Real Impact</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#526174] sm:text-base">
              A closer look at strategic thinking and meaningful results.
            </p>
          </div>

          {/* PROJECT GALLERY */}
          <div
            className={`project-gallery relative mx-auto mt-8 sm:mt-12 ${
              isVisible ? "gallery-visible" : ""
            }`}
            onPointerEnter={() => setIsPaused(true)}
            onPointerLeave={() => setIsPaused(false)}
          >
            {/* CAROUSEL FRAME */}
            <div className="project-carousel relative mx-auto">
              {projects.map((project, index) => {
                // Calculate position relative to the active project
                let distance = index - activeIndex;

                // Dynamically wrap projects around the carousel
                const totalProjects = projects.length;

                if (distance > totalProjects / 2) {
                  distance -= totalProjects;
                } else if (distance < -totalProjects / 2) {
                  distance += totalProjects;
                }

                const isCenter = distance === 0;

                // Show only 5 projects at a time
                if (Math.abs(distance) > 2) {
                  return null;
                }

                return (
                  <Link
                    to="/case-study"
                    key={project.id}
                    className={`project-card group absolute left-1/2 top-1/2 overflow-hidden rounded-lg bg-[#223752] ${project.size || ""} ${
                      isCenter ? "project-card-center" : ""
                    } ${isVisible ? "opacity-100" : "opacity-0"}`}
                    style={{
                      transform: `
                      translate(calc(-50% + ${distance * 210}px), -50%)
                      scale(${isCenter ? 1 : Math.abs(distance) === 1 ? 0.76 : 0.58})
                    `,
                      zIndex: 10 - Math.abs(distance),
                      opacity: Math.abs(distance) === 2 ? 0.75 : 1,
                      pointerEvents: Math.abs(distance) === 2 ? "none" : "auto",
                      transitionDelay: isVisible ? "0ms" : "0ms",
                    }}
                  >
                    {/* PROJECT IMAGE */}
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="h-full w-full object-cover"
                    />

                    {/* IMAGE OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#223752]/90 via-[#223752]/10 to-transparent" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* EXPLORE BUTTON */}
          <div className="relative z-20 mt-6 flex justify-center sm:mt-4">
            <Link
              to="/case-study"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D2223E] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#223752] sm:px-9"
            >
              Explore Case Studies
              <span className="transition-transform duration-300 group-hover:translate-x-1"></span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
