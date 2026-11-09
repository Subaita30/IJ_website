
// const growthSteps = [
//   {
//     number: "01",
//     title: "Understand Your Vision and Goal",
//     description:
//       "I will start with a consultation call with you to clearly understand your vision and goals in detail.",
//   },
//   {
//     number: "02",
//     title: "Check the Existing Model/Method",
//     description:
//       "I will review and audit the current processes to evaluate what's working and how they are performing.",
//   },
//   {
//     number: "03",
//     title: "Build the Strategy",
//     description:
//       "I will develop a strategy based on your vision, incorporating the strengths of the existing method.",
//   },
//   {
//     number: "04",
//     title: "Align the Team",
//     description:
//       "I will conduct a session to ensure all team members are aligned and working together as a cohesive unit to achieve the goal.",
//   },
//   {
//     number: "05",
//     title: "Run the Show",
//     description:
//       "Finally, we will execute the plan to deliver extraordinary results.",
//   },
// ];

// const GrowthHackingMethod = () => {
//   return (
//     <section className="bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
//       <div className="mx-auto w-full max-w-[1400px]">

//         {/* HEADER - TOP RIGHT */}
//         <div className="mb-10 flex justify-end sm:mb-14 lg:mb-16">
//           <div className="w-full sm:max-w-[600px] lg:max-w-[650px]">
//             <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D2223E]">
//               My Approach
//             </p>

//             <h2 className="text-3xl font-black leading-tight tracking-tight text-[#223752] sm:text-4xl lg:text-5xl">
//               My Growth Hacking{" "}
//               <span className="text-[#D2223E]">Method</span>
//             </h2>

//             <p className="mt-4 text-base leading-7 text-[#223752]/75 sm:text-lg sm:leading-8">
//               Here is how I will crack growth for you.
//             </p>

//             <div className="mt-5 h-[3px] w-20 bg-[#D2223E]" />
//           </div>
//         </div>

//         {/* PROCESS CARDS */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">

//           {growthSteps.map((step) => (
//             <div
//               key={step.number}
//               className="group flex min-h-[250px] flex-col rounded-2xl border border-[#223752]/10 bg-white p-6 shadow-sm transition-colors duration-300 hover:bg-gradient-to-br hover:from-[#223752] hover:via-[#223752] hover:to-[#D2223E] sm:p-7 lg:min-h-[270px] lg:p-8"
//             >
//               {/* NUMBER */}
//               <span className="mb-7 text-sm font-bold tracking-widest text-[#D2223E] transition-colors duration-300 group-hover:text-white/70">
//                 {step.number}
//               </span>

//               {/* TITLE */}
//               <h3 className="text-xl font-bold leading-snug text-[#223752] transition-colors duration-300 group-hover:text-white sm:text-2xl">
//                 {step.title}
//               </h3>

//               {/* DESCRIPTION */}
//               <p className="mt-4 text-sm leading-7 text-[#223752]/70 transition-colors duration-300 group-hover:text-white/80 sm:text-base sm:leading-8">
//                 {step.description}
//               </p>
//             </div>
//           ))}

//         </div>
//       </div>
//     </section>
//   );
// };

// export default GrowthHackingMethod;
