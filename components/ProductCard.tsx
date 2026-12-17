import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/format";
import { AddToCartButton } from "./AddToCartButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white p-4">
      <Link href={`/product/${product.id}`} className="block">
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={300}
          height={300}
          className="aspect-square w-full rounded-lg bg-neutral-100 object-contain"
        />
        <h2 className="mt-3 line-clamp-2 text-sm font-medium">{product.title}</h2>
      </Link>
      <p className="mt-2 text-lg font-semibold">{formatPrice(product.price)}</p>
      <div className="mt-auto pt-3">
        <AddToCartButton />
      </div>
    </article>
  );
}
