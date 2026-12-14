import { useEffect } from "react";

export default function AnalyticsTracker() {
  useEffect(() => {
    const ids = ["home","about","skills","projects","experience","contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            console.info(`[Analytics] Section viewed: ${entry.target.id}`);
          }
        });
      },
      { threshold: 0.4 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return null;
}