import Container from "../components/Container";
import seen1 from "../assets/seen1.png";
import seen2 from "../assets/seen2.png";
import seen3 from "../assets/seen3.jpeg";
import seen4 from "../assets/seen4.png";
import seen5 from "../assets/seen5.png";
import seen6 from "../assets/seen6.png";
import seen7 from "../assets/seen7.png";
import seen8 from "../assets/seen8.png";

const logos = [seen1, seen2, seen3, seen4, seen5, seen6, seen7, seen8];

function AsSeenOn() {
  return (
    <section className="overflow-hidden bg-[#F9FAFB] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
      <Container className="py-5 lg:py-8">
        {/* SECTION CONTAINER */}
        <div className="mx-auto w-full max-w-[1300px]">
          {/* HEADING */}
          <div className="mb-10 flex flex-col items-center">
            <h2 className="text-center text-2xl font-bold tracking-wide text-[#223752] sm:text-3xl">
              As Seen On
            </h2>

            {/* ACCENT LINE */}
            <div className="mt-4 h-1 w-14 rounded-full bg-[#D2223E]" />
          </div>

          {/* LOGO MARQUEE */}
          <div className="logo-marquee">
            <div className="logo-marquee-track">
              {/* FIRST SET */}
              <div className="logo-marquee-group">
                {logos.map((logo, index) => (
                  <div key={`first-${index}`} className="logo-marquee-item">
                    <img
                      src={logo}
                      alt={`Featured brand ${index + 1}`}
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              {/* DUPLICATE SET FOR SEAMLESS LOOP */}
              <div className="logo-marquee-group" aria-hidden="true">
                {logos.map((logo, index) => (
                  <div key={`second-${index}`} className="logo-marquee-item">
                    <img
                      src={logo}
                      alt=""
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default AsSeenOn;
