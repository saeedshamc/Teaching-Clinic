"use client";

import { useState } from "react";

interface AddToCartButtonProps {
  productId: number;
  productName: string;
}

export function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    // در پروژه واقعی: Server Action یا API call
    console.log(`Adding ${productName} (${productId}) to cart`);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <button onClick={handleAdd} disabled={added}>
      {added ? "Added!" : "Add to Cart"}
    </button>
  );
}
