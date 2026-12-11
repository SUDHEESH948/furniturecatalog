import { Tabs } from "../chrome";
import { CatalogGrid } from "../views";
export const metadata = { title: "Catalogs" };
export default function Page() { return <><Tabs active="Catalogs"/><CatalogGrid/></>; }
