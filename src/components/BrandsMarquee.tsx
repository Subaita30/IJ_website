import Container from "./Container";
import brand1 from "../assets/brand1.jpeg";
import brand2 from "../assets/brand2.jpeg";
import brand3 from "../assets/brand3.jpeg";
import brand4 from "../assets/brand4.jpeg";
import brand5 from "../assets/brand5.jpeg";
import brand6 from "../assets/brand6.jpeg";
import brand7 from "../assets/brand7.jpeg";
import brand8 from "../assets/brand8.jpeg";
import brand9 from "../assets/brand9.jpeg";
import brand10 from "../assets/brand10.jpeg";
import brand11 from "../assets/brand11.jpeg";
import brand12 from "../assets/brand12.jpeg";
import brand13 from "../assets/brand13.jpeg";
import brand15 from "../assets/brand14.jpeg";

const images= [
                    { name: "Brand 1", src: brand1 },
                    { name: "Brand 2", src: brand2 },
                    { name: "Brand 3", src: brand3 },
                    { name: "Brand 4", src: brand4 },
                    { name: "Brand 5", src: brand5 },
                    { name: "Brand 6", src: brand6 },
                    { name: "Brand 7", src: brand7 },
                    { name: "Brand 8", src: brand8 },
                    { name: "Brand 9", src: brand9 },
                    { name: "Brand 10", src: brand10 },
                    { name: "Brand 11", src: brand11 },
                    { name: "Brand 12", src: brand12 },
                    { name: "Brand 13", src: brand13 },
                    { name: "Brand 14", src: brand15 },
                ]

const BrandsMarquee = () => {
  return (
    <section className="mx-auto w-full max-w-325 overflow-hidden py-10">
<Container className="py-5 lg:py-8">
      {/* Section Heading */}
      <h2 className="mb-8 text-center text-xl text-[#D2223E] sm:text-2xl">
        Brands I've worked with
      </h2>

      {/* Moving Logos */}
      <div className="group w-full overflow-hidden">
        <div className="grid w-max grid-flow-col auto-cols-max animate-marquee-right gap-5 group-hover:[animation-play-state:paused]">

          {/* Original logos */}
          {images.map((brand, index) => (
            <div
              key={`brand-${index}`}
              className="flex shrink-0 items-center justify-center"
            >
              <img
                src={brand.src}
                alt={brand.name}
                title={brand.name}
                className="h-18 w-26 max-w-none object-contain"
              />
            </div>
          ))}

          {/* Duplicate logos */}
          {images.map((brand, index) => (
            <div
              key={`duplicate-${index}`}
              className="flex shrink-0 items-center justify-center"
              aria-hidden="true"
            >
              <img
                src={brand.src}
                alt=""
                className="h-18 w-26 max-w-none object-contain"
              />
            </div>
          ))}

        </div>
      </div>
     </Container>
    </section>
  );
};

export default BrandsMarquee;
