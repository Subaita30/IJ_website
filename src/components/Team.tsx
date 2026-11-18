
import group1 from "../assets/group1.jpeg";
import group4_2 from "../assets/group4_2.png";
import leadteam from "../assets/leadteam.jpeg";
import group2 from "../assets/group2.jpeg";

const Team = () => {
  return (
    
  
    <section className="relative overflow-hidden bg-transparent px-5 py-20 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1400px]">

        {/* SECTION INTRO */}
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-extrabold leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
            A Journey Built With{" "}
            <span className="text-[#D2223E]">Great People.</span>
          </h2>
        </div>

        {/* PHOTO COLLAGE */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">

          {/* PHOTO 1 - TOP LEFT */}
          <div className="group relative min-h-[230px] overflow-hidden rounded-2xl">
            <img
              src={group1}
              alt="Team collaboration"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* TEXT PANEL */}
          <div className="flex min-h-[250px] flex-col justify-center rounded-2xl border border-[#223752]/10 bg-white/60 p-7 lg:col-span-1">

            <h3 className="mb-4 text-2xl font-bold leading-snug text-[#223752] sm:text-3xl">
              Great People.
              <br />
              <span className="text-[#D2223E]">
                Shared Vision.
              </span>
              <br />
              Bigger Possibilities.
            </h3>

            <p className="text-sm leading-7 text-justify text-[#223752]/75 sm:text-base">
              Every journey is shaped by the people we meet, the teams we
              build, and the experiences we share. I've had the opportunity to
              work alongside talented individuals and dedicated teams who turn
              ideas into meaningful results.
            </p>
          </div>

          {/* PHOTO 3 - TOP RIGHT */}
          <div className="group relative min-h-[230px] overflow-hidden rounded-2xl lg:col-span-2">
            <img
              src={group4_2}
              alt="Team gathering"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          {/* PHOTO 4 - BOTTOM LEFT */}
          <div className="group relative min-h-[200px] overflow-hidden rounded-2xl sm:min-h-[250px] lg:col-span-2">
            <img
              src={leadteam}
              alt="Team members working together"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#223752]/35 to-transparent" />
          </div>

          {/* PHOTO 5 - BOTTOM RIGHT */}
          <div className="group relative min-h-[250px] overflow-hidden rounded-2xl lg:col-span-2">
            <img
              src={group2}
              alt="Shared team experience"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

        </div>

        {/* BOTTOM STATEMENT */}
        <p className="mt-8 text-center text-sm font-medium tracking-wide text-[#223752]/65 sm:text-base">
          Different talents. One shared vision. Countless possibilities.
        </p>

      </div>
    </section>
  );
};

export default Team;
