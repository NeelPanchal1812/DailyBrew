import classic from "@/data/products/classic-cold-brew.json";
import hazelnut from "@/data/products/hazelnut-cold-brew.json";

export type Product = typeof classic;

// Add a new product by creating a JSON file in data/products and listing it here.
export const products: Product[] = [classic, hazelnut];
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
export const discountPct = (p: Product) => Math.round(((p.mrp - p.price) / p.mrp) * 100);
