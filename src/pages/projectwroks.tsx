
// import { Link } from "react-router-dom";
// // import { useEffect, useState, useRef } from "react";
// const projects = [
//   {
//     id: "01",
//     title: "Roof Guard - Roofing Service Platform",
//     description:
//       "A digital platform designed to simplify roofing services and connect customers with reliable solutions.",
//     background: "#EAF5FC",
//     image: "/assets/project1.jpg",
//   },
//   {
//     id: "02",
//     title: "Billance - Smart Billing, Faster Payments",
//     description:
//       "Automate invoicing, track payments, and get real-time insights — all in one simple, intelligent platform.",
//     background: "#ecc5bf",
//     image: "/assets/project2.jpg",
//   },
//   {
//     id: "03",
//     title: "Brand Growth & Digital Campaign",
//     description:
//       "Creative marketing and strategic execution designed to strengthen brand presence and business growth.",
//     background: "#EAEFF8",
//     image: "/assets/project3.jpg",
//   },
// ];

// export default function ProjectWroks() {
//   return (
//     <section className="relative bg-[#F9FAFB]">

//       {/* SECTION HEADING */}
//       <div className="px-5 pb-10 pt-16 sm:px-8 lg:px-12">
//         <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6">
//           <div>
//             <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D2223E]">
//               Selected Projects
//             </p>

//             <h2 className="text-4xl font-bold text-[#223752] sm:text-5xl lg:text-6xl">
//               Real Projects.
//               <br />
//               <span className="text-[#D2223E]">Real Impact.</span>
//             </h2>
//           </div>

//           <Link
//             to="/case-study"
//             className="hidden rounded-full bg-[#223752] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#D2223E] sm:inline-block"
//           >
//             View All Projects →
//           </Link>
//         </div>
//       </div>

//       {/* STACKING CARDS */}
//       <div className="relative">

//         {projects.map((project, index) => (
//           <div
//             key={project.id}
//             className="relative h-[100svh]"
//             style={{ zIndex: index + 1 }}
//           >
//             <article
//               className="sticky top-0 flex h-[100svh] items-center justify-center px-4 py-5 sm:px-8 lg:px-12"
//             >
//               <div
//                 className="flex h-full max-h-[720px] w-full max-w-[1440px] flex-col overflow-hidden rounded-2xl p-5 shadow-xl sm:p-8 lg:p-10"
//                 style={{ backgroundColor: project.background }}
//               >
//                 {/* CARD TOP */}
//                 <div className="flex items-center justify-between">
//                   <span className="text-sm font-bold tracking-widest text-[#D2223E]">
//                     PROJECT {project.id}
//                   </span>

//                   <Link
//                     to="/case-study"
//                     className="rounded-full border border-[#223752]/30 px-4 py-2 text-sm font-semibold text-[#223752] transition hover:bg-[#223752] hover:text-white"
//                   >
//                     Explore Project ↗
//                   </Link>
//                 </div>

//                 {/* CARD CONTENT */}
//                 <div className="grid min-h-0 flex-1 items-center gap-6 pt-6 lg:grid-cols-2 lg:gap-10">

//                   <div className="flex flex-col justify-center">
//                     <h3 className="text-3xl font-bold leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
//                       {project.title}
//                     </h3>

//                     <p className="mt-5 max-w-lg text-sm leading-7 text-[#526174] sm:text-base sm:leading-8">
//                       {project.description}
//                     </p>

//                     <Link
//                       to="/case-study"
//                       className="mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#D2223E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#223752]"
//                     >
//                       View Case Study <span>↗</span>
//                     </Link>
//                   </div>

//                   {/* PROJECT IMAGE */}
//                   <div className="flex min-h-0 h-full items-center justify-center overflow-hidden rounded-xl">
//                     <img
//                       src={project.image}
//                       alt={project.title}
//                       className="h-full w-full object-contain"
//                     />
//                   </div>

//                 </div>
//               </div>
//             </article>
//           </div>
//         ))}

//       </div>
//     </section>
//   );
// }
