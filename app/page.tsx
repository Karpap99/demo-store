import { ProductCard } from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export default async function CatalogPage() {
  const products = await getProducts();

  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Каталог</h1>
      <div className="grid grid-cols-[repeat(4,280px)] gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
