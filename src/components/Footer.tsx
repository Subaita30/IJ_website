
import { Link } from "react-router-dom";

const usefulLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Case Studies", path: "/case-study" },
  { name: "Photo Story", path: "/photo-story" },
  { name: "Blog", path: "/blog" },
  { name: "Contact", path: "/contact" }, 
];

export default function Footer() {
  return (
    <footer
    id="site-footer"
    className="relative w-full overflow-hidden bg-[#223752] text-white"
    >

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 pt-14 sm:px-10 lg:px-16">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-[1.1fr_1.2fr_0.6fr] lg:gap-16">

          {/* Profile and Organizations */}
          <div>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              Imtiaj Jehad<span className="text-[#D2223E]">.</span>
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Creative Marketing Professional
            </p>

            <div className="mt-5 space-y-7 sm:mt-10">

              {/* Lead Bangladesh */}
              <div>
                <p className="text-sm font-semibold text-white">
                  Managing Director and CEO
                </p>

                <a
                  href="https://leadbangladesh.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-gray-400 transition hover:text-[#D2223E]"
                >
                  Lead Bangladesh Ltd. ↗
                </a>
              </div>

              {/* Lead Marketing */}
              <div>
                <p className="text-sm font-semibold text-white">
                  Creative Lead
                </p>

                <a
                  href="https://leadmarketingglobal.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-gray-400 transition hover:text-[#D2223E]"
                >
                  Lead Marketing Inc. ↗
                </a>
              </div>

              {/* Team Chittagong */}
              <div>
                <p className="text-sm font-semibold text-white">
                  Founder and President
                </p>

                <a
                  
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-sm text-gray-400"
                >
                  Team Chittagong 
                </a>
              </div>

            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Address
            </h3>

            <div className="mt-5 space-y-7 sm:mt-10">

              <div>
                <p className="mb-2 text-sm font-semibold text-white">
                  Canada
                </p>

                <p className="max-w-sm text-sm leading-7 text-gray-400">
                  136 Bonaventure Ave,
                  <br />
                  St. John’s, NL, Canada
                </p>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold text-white">
                  Bangladesh
                </p>

                <p className="text-sm leading-7 text-gray-400">
                  <span className="font-medium text-gray-300">
                    Chittagong:
                  </span>
                  <br />
                  O.R. Nizam Road, Road 1,
                  House 8, GEC.
                </p>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  <span className="font-medium text-gray-300">
                    Dhaka:
                  </span>
                  <br />
                  House 751 (Lift: 2), Road 11,
                  Avenue 04, Mirpur DOHS.
                </p>
              </div>

            </div>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.2em] text-white">
              Useful Links
            </h3>

            <ul className="grid grid-cols-3 gap-x-4 gap-y-4 sm:flex sm:flex-col sm:gap-y-4">
              {usefulLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-400 transition duration-300 hover:pl-2 hover:text-[#D2223E]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider and Get Started Button */}
        <div className="relative border-t border-white/30 pt-7 pb-0">

          <Link
            to="/services"
            className="absolute -top-5 right-0 rounded-full bg-white px-7 py-2 text-sm font-semibold text-black transition duration-300 hover:bg-[#D2223E] hover:text-white"
          >
            View services
          </Link>

          <div className="grid grid-cols-1 gap-5 pt-4 md:grid-cols-2">

            <p className="max-w-md sm:max-w-sm text-sm text-justify leading-6 text-gray-400">
              From branding to digital marketing, our expert team is here to elevate your brand
              and connect you with your audience.
            </p>

            <div className="flex items-start md:justify-end">
              <Link
                to="/contact"
                className="text-sm text-gray-400 transition hover:text-white"
              >
                Let's Talk ↗
              </Link>
            </div>

          </div>
        </div>

        
        {/* Oversized Footer Name */}
        <div className="relative mt-0 h-[clamp(75px,17vw,230px)] overflow-hidden flex justify-center">

          <h2 className="absolute bottom-[-0.02em] left-1/2 -translate-x-1/2 sm:pr-5 whitespace-nowrap text-[clamp(3rem,11vw,13rem)] sm:text-[clamp(4rem,13vw,13rem)] font-black uppercase leading-[0.8] tracking-[-0.07em] text-[#cf364f]">
            IMTIAJ JEHAD
          </h2>

        </div>


      </div>
    </footer>
  );
}
