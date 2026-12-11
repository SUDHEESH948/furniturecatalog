import { notFound } from "next/navigation";
import { projects } from "../../data";
import { ProjectDetail } from "../../views";
export function generateStaticParams() { return projects.map(p => ({project:p.id})); }
export default async function Page({params}: {params:Promise<{project:string}>}) {
  const {project} = await params;
  const data = projects.find(p => p.id === project);
  if (!data) notFound();
  return <ProjectDetail key={data.id} project={data}/>;
}
