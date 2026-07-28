"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

export function AnalyticsTracker() {
  useEffect(() => {
    const seenSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const name = (entry.target as HTMLElement).dataset.gaSection;
          if (!name || !entry.isIntersecting || seenSections.has(name)) continue;
          seenSections.add(name);
          trackEvent("section_view", { section_name: name });
        }
      },
      // Sections are often taller than the viewport, so a percent-of-target
      // threshold (e.g. 0.5) can never be satisfied. Instead, shrink the
      // root to a thin horizontal band around vertical center and count a
      // section as "viewed" once any part of it crosses that band.
      { threshold: 0, rootMargin: "-45% 0px -45% 0px" }
    );
    document.querySelectorAll("[data-ga-section]").forEach((el) => observer.observe(el));

    function handleClick(event: MouseEvent) {
      const target = (event.target as HTMLElement).closest<HTMLElement>("[data-ga-cta]");
      if (!target) return;
      const eventName = target.dataset.gaEvent ?? "cta_click";
      trackEvent(eventName, {
        cta_id: target.dataset.gaCta ?? "",
        ...(target.dataset.gaValue ? { value: Number(target.dataset.gaValue) } : {}),
      });
    }
    document.addEventListener("click", handleClick);

    return () => {
      observer.disconnect();
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return null;
}
