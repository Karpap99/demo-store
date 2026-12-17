"use client";

import { useCart } from "./CartProvider";

export function AddToCartButton() {
  const { add } = useCart();

  return (
    <button
      type="button"
      onClick={add}
      className="inline-block whitespace-nowrap rounded-lg bg-neutral-900 px-10 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
    >
      У кошик
    </button>
  );
}
