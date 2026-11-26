
import Container from "../components/Container";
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





const VentureBrands = () => {
  return (
    <section className="bg-[#F9FAFB] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
<Container className="py-5 lg:py-8">
      <div className="mx-auto w-full max-w-[1400px]">

        {/* SUCCESSFULLY ONGOING VENTURES */}
        <div className="mb-16 sm:mb-20">

          {/* HEADING */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-3xl font-black tracking-tight text-[#223752] sm:text-3xl lg:text-4xl">
              <span className="text-[#D2223E]">Successfully</span> Ongoing{" "}
              <span className="text-[#D2223E]">Ventures</span>
            </h2>

            <div className="mt-4 h-[3px] w-20 bg-[#D2223E]" />
          </div>

          {/* BRAND GRID */}
          
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">

            {ongoingBrands.map((brand, index) => (
              
            <div
                key={brand}
                className="flex h-[120px] items-center justify-center overflow-hidden rounded-xl border border-[#223752]/10 bg-white p-1 shadow-sm sm:h-[140px] sm:p-2 lg:h-[160px]"
            >

                <img
                  src={brand}
                  alt={`Ongoing venture ${index + 1}`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>

        {/* VENTURES ON PAUSE */}
        <div>

          {/* HEADING */}
          <div className="mb-8 sm:mb-10">
            <h2 className="text-3xl font-black tracking-tight text-[#223752] sm:text-3xl lg:text-4xl">
              Ventures on{" "}
              <span className="text-[#D2223E]">Pause</span>
            </h2>

            <div className="mt-4 h-[3px] w-20 bg-[#D2223E]" />
          </div>

          {/* BRAND GRID */}
          
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">

            {pausedBrands.map((brand, index) => (
              
                <div
                key={brand}
                className="flex h-[120px] items-center justify-center overflow-hidden rounded-xl border border-[#223752]/10 bg-white p-1 shadow-sm sm:h-[140px] sm:p-2 lg:h-[160px]"
                >

                <img
                  src={brand}
                  alt={`Paused venture ${index + 1}`}
                  className="h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

        </div>

      </div>
      </Container>
    </section>
  );
};

export default VentureBrands;
