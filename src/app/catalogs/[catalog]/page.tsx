import { notFound } from "next/navigation";
import { mainCatalogs } from "../../data";
import { CollectionPage } from "../../views";
export function generateStaticParams() { return mainCatalogs.map(c => ({catalog:c.id})); }
export default async function Page({params}: {params:Promise<{catalog:string}>}) {
  const {catalog} = await params;
  const data = mainCatalogs.find(c => c.id === catalog);
  if (!data) notFound();
  return <CollectionPage catalog={data}/>;
}
