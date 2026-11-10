
import { useEffect, useState } from "react";
import type { RefObject } from "react";
import { Link } from "react-router-dom";

type FloatingButtonsProps = {
  ctaRef?: RefObject<HTMLElement | null>;
  cardsRef?: RefObject<HTMLElement | null>;
};

function FloatingButtons({ ctaRef, cardsRef }: FloatingButtonsProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);

  // Detect when the L-shaped cards section is reached
useEffect(() => {
  const cardsSection = cardsRef?.current;

  if (!cardsSection) return;

  const handleScroll = () => {
    const sectionTop = cardsSection.getBoundingClientRect().top;

    // Show floating buttons when cards section enters viewport
    setIsScrolled(sectionTop <= window.innerHeight);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, [cardsRef]);

  // Detect footer visibility
  useEffect(() => {
    const footer = document.getElementById("site-footer");

    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        threshold: 0.05,
      }
    );

    observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  // Detect CTA visibility
  useEffect(() => {
    const ctaSection = ctaRef?.current;

    if (!ctaSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCtaVisible(entry.isIntersecting);
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(ctaSection);

    return () => observer.disconnect();
  }, [ctaRef]);

  if (isFooterVisible) return null;

  return (
    <div
      className={
        isScrolled
          ? `fixed bottom-6 right-4 z-50 flex flex-col gap-3 sm:right-6 ${
              isCtaVisible ? "max-sm:hidden" : ""
            }`
          : "relative z-20 mx-4 flex flex-col items-end gap-3 sm:mx-8 lg:mx-12"
      }
    >
      <Link
        to="/services"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#223752] bg-[#F9FAFB] px-4 text-xs/4 font-semibold shadow-md transition duration-300 hover:bg-[#223752] hover:text-white lg:px-3 lg:text-xs xl:px-5 xl:py-3 xl:text-sm xl:text-black"
      >
        Explore Services
      </Link>

      <Link
        to="/contact"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#223752] bg-[#F9FAFB] px-4 text-xs/4 font-semibold text-[#223752] shadow-md transition duration-300 hover:border-[#D2223E] hover:bg-[#D2223E] hover:text-white lg:text-xs xl:px-5 xl:py-3 xl:text-sm"
      >
        Let's Talk
      </Link>
    </div>
  );
}

export default FloatingButtons;
