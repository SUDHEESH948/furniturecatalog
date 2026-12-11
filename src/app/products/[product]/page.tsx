import { notFound } from "next/navigation";
import { products } from "../../data";
import { ProductDetail } from "../../views";
export function generateStaticParams() { return products.map(p => ({product:p.id})); }
export default async function Page({params}: {params:Promise<{product:string}>}) {
  const {product} = await params;
  const data = products.find(p => p.id === product);
  if (!data) notFound();
  return <ProductDetail key={data.id} product={data}/>;
}
