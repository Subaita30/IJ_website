import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/services": "Services",
  "/case-study": "Case Study",
  "/photo-story": "Photo Story",
  "/contact": "Contact",
};

export default function usePageTitle() {
  const location = useLocation();

  useEffect(() => {
    const title = pageTitles[location.pathname] || "Imtiaj Jehad";

    document.title =
      title === "Imtiaj Jehad"
        ? title
        : `${title} | Imtiaj Jehad`;
  }, [location.pathname]);
}