"use client";

import { useState } from "react";
import { createCheckoutSession } from "@/app/actions";

export function BuyButton() {
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    setLoading(true);
    const url = await createCheckoutSession();
    if (url) window.location.href = url;
    setLoading(false);
  };

  return (
    <button onClick={handleBuy} disabled={loading} className="px-6 py-3 bg-blue-600 text-white rounded-lg">
      {loading ? "Processing..." : "Buy Now"}
    </button>
  );
}
