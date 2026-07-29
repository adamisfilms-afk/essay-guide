"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/track";

export function PurchaseTracker({
  transactionId,
  value,
  productSlug,
  productName,
}: {
  transactionId: string;
  value: number;
  productSlug: string;
  productName: string;
}) {
  useEffect(() => {
    const key = `essay-guide-purchase-tracked-${transactionId}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      // sessionStorage unavailable — fall through and track anyway rather
      // than silently dropping a real purchase.
    }

    trackEvent("purchase", {
      transaction_id: transactionId,
      value,
      currency: "AUD",
      items: [
        {
          item_id: productSlug,
          item_name: productName,
          price: value,
          quantity: 1,
        },
      ],
    });
  }, [transactionId, value, productSlug, productName]);

  return null;
}
