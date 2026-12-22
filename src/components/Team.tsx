import Container from "./Container";
import group1 from "../assets/group1.jpeg";
import group4_2 from "../assets/group4_2.png";
import leadbdgroup from "../assets/leadbdgroup.jpeg";
import group2 from "../assets/group2.jpeg";

const Team = () => {
  return (
    <section className="relative overflow-hidden bg-transparent px-5 py-20 sm:px-8 lg:px-12 lg:py-20">
      <Container>
        {/* SECTION INTRO */}
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-extrabold leading-tight text-[#223752] sm:text-4xl lg:text-5xl">
            A Journey Built With{" "}
            <span className="text-[#D2223E]">Great People.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:h-[850px] sm:grid-cols-2">
          {/* FIRST COLUMN */}
          <div className="flex flex-col gap-5 sm:grid sm:h-full sm:min-h-0 sm:grid-rows-5">
            {/* GROUP 1 - ROWS 1 & 2 */}
            <div className="flex min-h-0 items-center justify-center overflow-hidden rounded-xl sm:row-span-2">
              <img
                src={group1}
                alt="Team group photo"
                className="block h-full w-full object-contain"
              />
            </div>

            {/* HEADING - ROW 3 */}
            <div className="flex min-h-0 flex-col justify-center rounded-xl bg-gradient-to-br from-[#EAF0F7] via-[#F9FAFB] to-[#F8E9EC] p-7 sm:row-span-1">
              <h3 className="text-2xl font-bold leading-tight sm:text-3xl">
                <span className="text-[#223752]">Great People.</span>
                <br />
                <span className="text-[#D2223E]">Shared Vision.</span>
                <br />
                <span className="text-[#223752]">Bigger Possibilities.</span>
              </h3>
            </div>

            {/* LEAD BANGLADESH GROUP - ROWS 4 & 5 */}
            <div className="flex min-h-0 items-center justify-center overflow-hidden rounded-xl sm:row-span-2">
              <img
                src={leadbdgroup}
                alt="Lead Bangladesh team group photo"
                className="block h-full w-full object-contain"
              />
            </div>
          </div>

          {/* SECOND COLUMN */}
          <div className="flex flex-col gap-5 sm:grid sm:h-full sm:min-h-0 sm:grid-rows-5">
            {/* PARAGRAPH - ROW 1 */}
            <div className="flex min-h-0 flex-col justify-center rounded-xl bg-[#EAF0F7] p-7 sm:row-span-1">
              <p className="bg-gradient-to-r from-[#D2223E] to-[#223752] bg-clip-text text-base font-medium leading-7 text-transparent">
                Every journey is shaped by the people we meet, the teams we
                build, and the experiences we share. I've had the opportunity to
                work alongside talented individuals and dedicated teams who turn
                ideas into meaningful results.
              </p>
            </div>

            {/* GROUP 4_2 - ROWS 2 & 3 */}
            <div className="flex min-h-0 items-center justify-center overflow-hidden sm:row-span-2">
              <img
                src={group4_2}
                alt="Team group photo"
                className="block h-full w-full object-contain"
              />
            </div>

            {/* GROUP 2 - ROWS 4 & 5 */}
            <div className="flex min-h-0 items-center justify-center overflow-hidden sm:row-span-2">
              <img
                src={group2}
                alt="Team group photo"
                className="block h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM STATEMENT */}
        <p className="mt-8 text-center text-sm font-medium tracking-wide text-[#223752]/65 sm:text-base">
          Different talents. One shared vision. Countless possibilities.
        </p>
      </Container>
    
    </section>
  );
};

export default Team;
