import { getProduct, products } from "@/lib/data";
import ProductDetail from "@/components/ui/ProductDetail";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return notFound();
  return <ProductDetail product={product} />;
}
