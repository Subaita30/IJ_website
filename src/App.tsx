import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import usePageTitle from "./hooks/usePageTitle";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import AdminLogin from "./features/admin/pages/AdminLogin";
import RequireAdmin from "./features/admin/components/RequireAdmin";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import CaseStudy from "./pages/CaseStudy";
import Contact from "./pages/Contact";
import PhotoStory from "./pages/PhotoStory";
import Insights from "./pages/Insights";

import InsightDetails from "./pages/InsightDetails";

function PageTitleUpdater() {
  usePageTitle();
  return null;
}

function App() {
  const location = useLocation();

  // Scroll to top whenever the page route changes
  useEffect(() => {
    if (location.hash) return;

    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Handle navigation to a specific section through URL hash
  useEffect(() => {
    if (!location.hash) return;

    const timeout = window.setTimeout(() => {
      const element = document.querySelector(location.hash);

      element?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);

    return () => window.clearTimeout(timeout);
  }, [location.pathname, location.hash]);

  return (
    <>
      <PageTitleUpdater />

      <Routes>
        {/* Public website routes */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/photo-story" element={<PhotoStory />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<InsightDetails />} />
        </Route>
        {/* Admin login — public route */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected admin routes */}
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route
              index
              element={
                <div className="p-8">
                  <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                  <p className="mt-2 text-gray-500">
                    Dashboard content will be implemented next.
                  </p>
                </div>
              }
            />

            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Route>
        </Route>

        {/* 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
