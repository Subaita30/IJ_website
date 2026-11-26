import "../index.css";
import { useEffect, useRef, useState } from "react";
import Footer from "../components/Footer";


import BSRMcover from "../assets/BSRMcover.png";
import BSRM from "../assets/BSRM.jpg";
import cattleCover from "../assets/cattleCover.jpg";
import cattle from "../assets/cattle.webp";
import friolentoCover from "../assets/friolentoCover.jpg";
import friolento from "../assets/friolento.webp";
import gravityCover from "../assets/gravityCover.jpg";
import gravity from "../assets/gravity.webp";
import microlifeCover from "../assets/microlifeCover.jpg";
import microlife from "../assets/microlife.webp";
import buildtestCover from "../assets/buildtestCover.jpg";
import buildTest from "../assets/buildTest.webp";

import jeansFellow2 from "../assets/jeansFellow2.jpg";
import project1_2 from "../assets/project1_2.jpg";
import greenvest from "../assets/greenvest.webp";
import ISC from "../assets/ISC.webp";
import premier from "../assets/premier.webp";
type CaseStudyProject = {
  name: string;
  coverImage?: string;
  detailsImage: string;
};

const caseStudies: CaseStudyProject[] = [
  {
    name: "BSRM",
    coverImage: BSRMcover,
    detailsImage: BSRM,
  },
  {
    name: "Cattle Expo",
    coverImage: cattleCover,
    detailsImage: cattle,
  },
  {
    name: "Friolento",
    coverImage: friolentoCover,
    detailsImage: friolento,
  },
  {
    name: "Gravity Fitness",
    coverImage: gravityCover,
    detailsImage: gravity,
  },
  {
    name: "Microlife",
    coverImage: microlifeCover,
    detailsImage: microlife,
  },
  {
    name: "Build Test",
    coverImage: buildtestCover,
    detailsImage: buildTest,
  },
  {
  name: "jeansFellow2",
  detailsImage: jeansFellow2,
},
{
  name: "project1_2",
  detailsImage: project1_2,
},
{
  name: "Greenvest",
  detailsImage: greenvest,
},
{
  name: "ISC",
  detailsImage: ISC,
},
{
  name: "premier",
  detailsImage: premier,
},
];


const CaseStudyCard = ({ project }: { project: CaseStudyProject }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const [isMobileDetailsVisible, setIsMobileDetailsVisible] =
    useState(false);

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    // Automatic animation only on touch devices
    const isTouchDevice = window.matchMedia("(hover: none)").matches;

    if (!isTouchDevice) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.9) {
            if (timer) clearTimeout(timer);

            timer = setTimeout(() => {
              setIsMobileDetailsVisible(true);
              timer = null;
            }, 1000);
          } else {
            if (timer) {
              clearTimeout(timer);
              timer = null;
            }

            setIsMobileDetailsVisible(false);
          }
        });
      },
      {
        threshold: [0, 0.9, 1],
      },
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      observer.disconnect();

      if (timer) clearTimeout(timer);
    };
  }, []);

  const showDetails = isMobileDetailsVisible || isHovered;

  // Check whether this project has a separate cover image
  const hasCoverImage = Boolean(project.coverImage);

  return (
    <div
      ref={cardRef}
      className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#223752]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* MAIN IMAGE */}
      <img
        src={project.coverImage || project.detailsImage}
        alt={project.name}
        loading="lazy"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
          hasCoverImage && showDetails ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* BLACK OVERLAY */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 transition-opacity duration-700 ease-in-out ${
          showDetails ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* COMPANY NAME */}
      <div
        className={`absolute left-5 top-5 z-10 transition-all duration-500 sm:left-7 sm:top-7 ${
          showDetails
            ? "-translate-y-2 opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        
      </div>

      {/* DETAILS IMAGE - ONLY FOR PROJECTS WITH COVER IMAGES */}
      {hasCoverImage && (
        <img
          src={project.detailsImage}
          alt={`${project.name} project details`}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-in-out ${
            showDetails ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};


const CaseStudy = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752]">
      {/* CASE STUDY HERO SECTION */}
      <section className="relative isolate mt-5 flex min-h-[520px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] px-5 py-24 sm:px-8 sm:py-28 lg:min-h-[620px] lg:px-12 lg:py-36">
        {/* BACKGROUND GRADIENTS */}
<div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
  <div className="absolute -top-40 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-[#223752]/10 blur-[120px]" />

  <div className="absolute bottom-0 right-[-10%] h-[350px] w-[450px] rounded-full bg-[#D2223E]/15 blur-[110px]" />
</div>

        {/* Hero Content */}
        <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center text-center">
          {/* Heading */}
          <h1 className="max-w-[1000px] text-4xl leading-[1.15] font-extrabold tracking-tight text-[#223752] sm:text-5xl md:text-6xl lg:text-7xl">
            WHERE VISION MEETS
            <span className="text-[#D2223E]"> EXECUTION.</span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[800px] text-sm leading-7 text-[#526174] sm:mt-9 sm:text-base sm:leading-8 lg:text-lg">
            <span className="font-semibold text-[#223752]">
              Strategic Vision, Creative Execution, Lasting Impact
            </span>{" "}
            — discover the thinking behind every successful project. Each case
            study explores real-world challenges, thoughtful strategies,
            innovative solutions, and measurable outcomes. These stories reflect
            the power of creativity, collaboration, and purposeful execution,
            offering valuable insights into how businesses overcome obstacles,
            unlock opportunities, and achieve meaningful, sustainable growth.
          </p>
        </div>
      </section>

      {/* CASE STUDY GALLERY */}
      <section className="bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          {/* PROJECT GRID */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2 lg:gap-5">
            {caseStudies.map((project) => (
              <CaseStudyCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>
      <Footer/>
    </main>
  );
};

export default CaseStudy;
