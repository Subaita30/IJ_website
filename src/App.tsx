import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import usePageTitle from "./hooks/usePageTitle";

import Navbar from "./navigation/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import CaseStudy from "./pages/CaseStudy";
import Contact from "./pages/Contact";
import PhotoStory from "./pages/PhotoStory";

function PageTitleUpdater() {
  usePageTitle();
  return null;
}

function App() {
  const location = useLocation();

  const isAboutPage = location.pathname === "/about";
  const isHomePage = location.pathname === "/";
  // Scroll to top whenever the page route changes
  useEffect(() => {
    if (location.hash) return;

    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle navigation to a specific section through URL hash
  useEffect(() => {
    if (!location.hash) return;

    const timeout = setTimeout(() => {
      const element = document.querySelector(location.hash);

      element?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);

    return () => clearTimeout(timeout);
  }, [location.pathname, location.hash]);
  return (
    <>
      <PageTitleUpdater />

      <div
        className={`relative min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752] ${
          isAboutPage ? "isolate" : ""
        }`}
      >
        {/* ABOUT PAGE GRADIENT */}
        {isAboutPage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-[850px]"
            style={{
              background: `
        radial-gradient(
          ellipse 85% 65% at 50% 0%,
          rgba(34, 55, 82, 0.50) 0%,
          rgba(34, 55, 82, 0.22) 35%,
          rgba(34, 55, 82, 0.06) 65%,
          transparent 100%
        ),
        radial-gradient(
          ellipse 85% 45% at 50% 60%,
          rgba(210, 34, 62, 0.40) 0%,
          rgba(210, 34, 62, 0.20) 35%,
          rgba(210, 34, 62, 0.06) 65%,
          transparent 100%
        )
      `,
            }}
          />
        )}

        {/* HOME PAGE GRADIENT */}
        {isHomePage && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            {/* Red Gradient */}
            <div
              className="
            absolute
            -left-20
            top-[250px]
            h-[500px]
            w-[500px]
            rounded-full
            bg-[#D2223E]/30
            blur-[120px]
          "
            />

            {/* Navy Gradient */}
            <div
              className="
            absolute
            -right-20
            top-0
            h-[600px]
            w-[600px]
            rounded-full
            bg-[#223752]/30
            blur-[120px]
          "
            />
          </div>
        )}

        {/* NAVBAR */}
        <div className="relative z-20">
          <Navbar />
        </div>

        {/* PAGE CONTENT */}
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/case-study" element={<CaseStudy />} />
            <Route path="/photo-story" element={<PhotoStory />} />
            <Route path="/contact" element={<Contact />} />

            <Route
              path="*"
              element={<h1 className="p-10 text-3xl">404 - Page Not Found</h1>}
            />
          </Routes>
        </div>
      </div>
    </>
  );
}

export default App;
