
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/IJ_Logo.png";
const navItems = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Case Study", path: "/case-study" },
  { label: "Blog", path: "/blog" },
  { label: "Photo Story", path: "/photo-story" },
  { label: "Realtor", path: "/realtor" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    
<nav className="relative z-20 mx-auto flex w-full xl:max-w-[1400px] flex-wrap items-center justify-between gap-5 bg-transparent px-6 pt-7 sm:px-10 lg:px-18">

      <Link to="/" className="shrink-0">
        <img
          src={logo}
          alt="Imtiaj Jehad--logo"
          className="h-16 w-30 object-contain -ml-2 sm:h-16 sm:w-32 sm:ml-0 lg:h-20 lg:w-40"
        />
      </Link>

      <div className="hidden flex-wrap items-center gap-x-7 gap-y-3 lg:flex">
        {navItems.map(({ label, path }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `xl:text-[20px] font-medium transition hover:text-[#D2223E] ${
                isActive ? "text-[#D2223E]" : "text-[#223752]"
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>

    {/* MOBILE HAMBURGER BUTTON */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex items-center justify-center p-2 text-[#223752] hover:text-[#D2223E] lg:hidden"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={27} /> : <Menu size={27} />}
      </button>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="absolute left-0 right-0 top-full z-50 flex flex-col gap-4 bg-[#F9FAFB] px-6 py-5 shadow-md lg:hidden">
          {navItems.map(({ label, path }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `text-base font-medium transition hover:text-[#D2223E] ${
                  isActive ? "text-[#D2223E]" : "text-[#223752]"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
