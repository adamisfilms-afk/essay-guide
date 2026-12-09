"use client";

import { useEffect } from "react";

/**
 * Visitors arriving from an email or campaign link (any utm_* parameter)
 * land straight on the pricing options instead of the top of the page.
 */
export function ScrollToPricing() {
  useEffect(() => {
    if (window.location.hash) return;
    const params = new URLSearchParams(window.location.search);
    const fromCampaign = [...params.keys()].some((key) => key.startsWith("utm_"));
    if (!fromCampaign) return;
    document.getElementById("pricing")?.scrollIntoView({ block: "start" });
  }, []);

  return null;
}
