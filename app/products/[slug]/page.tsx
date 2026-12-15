import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ProductView from "@/components/ProductView";
import { getProduct, products } from "@/lib/data";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  return { title: p ? `${p.name} | Daily Brew` : "Not found", description: p?.description };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  return <ProductView p={product} />;
}
