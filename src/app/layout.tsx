import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/playfair-display";
import "./globals.css";
import { Chrome } from "./chrome";
export const metadata: Metadata = { title: { default: "FORMA. Furniture & Interiors", template: "%s | FORMA." }, description: "Explore the FORMA. digital furniture showroom and build a furniture quotation." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Chrome>{children}</Chrome></body></html>;
}
