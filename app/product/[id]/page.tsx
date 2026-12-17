import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/AddToCartButton";
import { formatPrice } from "@/lib/format";
import { getProduct } from "@/lib/products";

export default function ProductPage({ params }: PageProps<"/product/[id]">) {
  return (
    <Suspense fallback={<p className="text-neutral-500">Завантаження товару...</p>}>
      <ProductDetails params={params} />
    </Suspense>
  );
}

async function ProductDetails({
  params,
}: {
  params: PageProps<"/product/[id]">["params"];
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Назад до каталогу
      </Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Image
          src={product.images[0] ?? product.thumbnail}
          alt={product.title}
          width={600}
          height={600}
          priority
          className="aspect-square w-full rounded-xl bg-white object-contain"
        />
        <div>
          {product.brand && (
            <p className="text-sm text-neutral-500">{product.brand}</p>
          )}
          <h1 className="mt-1 text-2xl font-semibold">{product.title}</h1>
          <p className="mt-4 text-neutral-700">{product.description}</p>
          <p className="mt-6 text-3xl font-semibold">{formatPrice(product.price)}</p>
          <div className="mt-6">
            <AddToCartButton />
          </div>
        </div>
      </div>
    </div>
  );
}
