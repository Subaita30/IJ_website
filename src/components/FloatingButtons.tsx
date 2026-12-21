import { useEffect, useState } from "react";
import type { RefObject } from "react";
import { Link } from "react-router-dom";

type FloatingButtonsProps = {
  heroRef?: RefObject<HTMLElement | null>;
  ctaRef?: RefObject<HTMLElement | null>;
  cardsRef?: RefObject<HTMLElement | null>;
  variant?: "floating" | "hero";
};

function FloatingButtons({
  heroRef,
  ctaRef,
  cardsRef,
  variant = "floating",
}: FloatingButtonsProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [isCtaVisible, setIsCtaVisible] = useState(false);
  const [isAboutScrolled, setIsAboutScrolled] = useState(false);
  // Show floating buttons after Brands section
  useEffect(() => {
    const brandsSection = cardsRef?.current;

    if (!brandsSection) return;

    const handleScroll = () => {
      const sectionTop = brandsSection.getBoundingClientRect().top;

      // Show buttons only after the Brands section has passed
      setIsScrolled(sectionTop <= window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [cardsRef]);
  // About page: show buttons after hero section ends
  useEffect(() => {
    if (!heroRef) return;

    const handleScroll = () => {
      const hero = heroRef.current;

      if (!hero) return;

      const heroBottom = hero.getBoundingClientRect().bottom;

      setIsAboutScrolled(heroBottom <= 0);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [heroRef]);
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
      },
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
      },
    );

    observer.observe(ctaSection);

    return () => observer.disconnect();
  }, [ctaRef]);

  if (isFooterVisible || (variant === "floating" && ctaRef && isCtaVisible)) {
    return null;
  }

  // Hero buttons: positioned underneath desktop supporting text
  if (variant === "hero") {
    return (
      <div className="hidden lg:absolute lg:left-0 lg:bottom-35 lg:z-20 lg:flex lg:items-center lg:gap-4 xl:left-[-20px] xl:bottom-53">
        <Link
          to="/services"
          className="inline-flex h-12 w-44 shrink-0 items-center justify-center rounded-full bg-[#D2223E] px-6 text-sm font-semibold text-white shadow-md transition duration-300 hover:bg-[#223752]"
        >
          Explore Services
        </Link>

        <Link
          to="/contact"
          className="inline-flex h-12 w-44 shrink-0 items-center justify-center rounded-full border border-[#223752] bg-transparent px-6 text-sm font-semibold text-[#223752] shadow-md transition duration-300 hover:bg-[#223752] hover:text-white"
        >
          Let's Talk
        </Link>
      </div>
    );
  }

  return (
    <div
      className={
        (heroRef ? isAboutScrolled : isScrolled)
          ? "fixed bottom-6 right-4 z-50 flex flex-col gap-3 sm:right-6"
          : "hidden"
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
