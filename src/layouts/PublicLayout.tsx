import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../navigation/Navbar";

export default function PublicLayout() {
  const { pathname } = useLocation();

  const isAboutPage = pathname === "/about";
  const isHomePage = pathname === "/";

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
          <div
            className="
              absolute -left-20 top-[250px]
              h-[500px] w-[500px]
              rounded-full bg-[#D2223E]/30 blur-[120px]
            "
          />

          <div
            className="
              absolute -right-20 top-0
              h-[600px] w-[600px]
              rounded-full bg-[#223752]/30 blur-[120px]
            "
          />
        </div>
      )}

      {/* PUBLIC NAVBAR */}
      <div className="relative z-20">
        <Navbar />
      </div>

      {/* PUBLIC PAGE CONTENT */}
      <main className="relative z-10">
        <Outlet />
      </main>
    </div>
  );
}