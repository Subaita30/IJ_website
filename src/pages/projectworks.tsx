
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.jpg";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.jpg";
import project5 from "../assets/project5.jpg";
import CSbg from "../assets/CSbg.avif";

const projects = [
  {
    id: "01",
    image:project1,
    alt: "Roof Guard project",
    position:
      "left-[3%] top-[35%] w-[35%] rotate-[-7deg]",
    delay: "0ms",
  },
  {
    id: "02",
    image:project2,
    alt: "Billance project",
    position:
      "left-[36%] top-[23%] w-[42%] rotate-[4deg]",
    delay: "250ms",
  },
  {
    id: "03",
    image: project3,
    alt: "Brand growth campaign",
    position:
      "right-[3%] top-[37%] w-[33%] rotate-[7deg]",
    delay: "500ms",
  },
  {
    id: "04",
    image: project4,
    alt: "Digital marketing project",
    position:
      "left-[17%] top-[7%] w-[25%] rotate-[5deg]",
    delay: "750ms",
  },
  {
    id: "05",
    image: project5,
    alt: "Creative branding project",
    position:
      "right-[14%] top-[9%] w-[23%] rotate-[-5deg]",
    delay: "1000ms",
  },
  
];

export default function ProjectWroks() {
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
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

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
             
            <span className="text-[#D2223E]">
              Real Impact
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#526174] sm:text-base">
            A closer look at strategic thinking and meaningful results.
          </p>
        </div>

        {/* SCATTERED IMAGE AREA */}
        <div className="relative mx-auto mt-12 h-[650px] max-w-[1200px] sm:mt-16 sm:h-[750px] lg:h-[800px]">

          {projects.map((project) => (
            <div
              key={project.id}
              className={`absolute ${project.position} overflow-hidden rounded-lg border-[3px] bg-white shadow-[0_15px_40px_rgba(34,55,82,0.15)] transition-all duration-700 hover:z-20 hover:scale-105 hover:rotate-0 sm:rounded-lg sm:border-[2px] ${
                isVisible
                  ? "scale-100 opacity-100"
                  : "scale-50 opacity-0"
              }`}
              style={{
                transitionDelay: isVisible
                  ? project.delay
                  : "0ms",
              }}
            >
              <img
                src={project.image}
                alt={project.alt}
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
          ))}

        </div>

        {/* EXPLORE BUTTON */}
        <div
          className={`relative z-20 -mt-10 flex justify-center transition-all duration-700 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
          style={{
            transitionDelay: isVisible ? "1500ms" : "0ms",
          }}
        >
          <Link
            to="/case-study"
            className="group inline-flex items-center gap-3 rounded-full bg-[#223752] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#D2223E] sm:px-9"
          >
            Explore Case Studies

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
