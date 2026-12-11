import { notFound } from "next/navigation";
import { catalogs } from "../../data";
import { CollectionPage } from "../../views";
export function generateStaticParams() { return catalogs.map(c => ({catalog:c.id})); }
export default async function Page({params}: {params:Promise<{catalog:string}>}) {
  const {catalog} = await params;
  const data = catalogs.find(c => c.id === catalog);
  if (!data) notFound();
  return <CollectionPage catalog={data}/>;
}
