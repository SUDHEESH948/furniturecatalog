import { notFound } from "next/navigation";
import { catalogs } from "../../../data";
import { Listing } from "../../../views";
export function generateStaticParams() {
  return catalogs.flatMap(catalog => catalog.collections.map(collection => ({catalog:catalog.id, collection:collection.id})));
}
export default async function Page({params}: {params:Promise<{catalog:string;collection:string}>}) {
  const {catalog,collection} = await params;
  const category = catalogs.find(c => c.id === catalog);
  const group = category?.collections.find(c => c.id === collection);
  if (!category || !group) notFound();
  return <Listing key={catalog + "/" + collection} catalog={category} collection={group}/>;
}
