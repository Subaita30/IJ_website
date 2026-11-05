
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./navigation/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Realtor from "./pages/Realtor";

function App() {
  const location = useLocation();

  const isAboutPage = location.pathname === "/about";

  return (
    <div
      className={`relative min-h-screen overflow-hidden bg-[#F9FAFB] text-[#223752] ${
        isAboutPage ? "isolate" : ""
      }`}
    >
      {/* ABOUT PAGE GRADIENT */}
      {isAboutPage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            
          background: `
            linear-gradient(
              to bottom,
              rgba(34, 55, 82, 0.48) 0%,
              rgba(34, 55, 82, 0.18) 25%,
              rgba(249, 250, 251, 0) 50%,
              rgba(210, 34, 62, 0.32) 75%,
              rgba(210, 34, 62, 0.48) 100%
            )
          `,

          }}
        />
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
          <Route
            path="/services"
            element={<h1 className="p-10 text-3xl">Services Page</h1>}
          />
          <Route
            path="/case-study"
            element={<h1 className="p-10 text-3xl">Case Study Page</h1>}
          />
          <Route
            path="/photo-story"
            element={<h1 className="p-10 text-3xl">Photo Story Page</h1>}
          />
          <Route
            path="/blog"
            element={<h1 className="p-10 text-3xl">Blog Page</h1>}
          />
          <Route
            path="/contact"
            element={<h1 className="p-10 text-3xl">Contact Page</h1>}
          />
          <Route path="/realtor" element={<Realtor />} />
          <Route
            path="*"
            element={<h1 className="p-10 text-3xl">404 - Page Not Found</h1>}
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
