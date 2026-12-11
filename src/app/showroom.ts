import { create } from "zustand";
import { persist } from "zustand/middleware";
import { company, type Product } from "./data";

export type Item = { key: string; id: string; finish: string; colour: string; material: string; quantity: number };
type Showroom = {
  items: Item[];
  wishlist: string[];
  comparison: string[];
  panel: "quote" | "wishlist" | "compare" | null;
  show: (panel: Showroom["panel"]) => void;
  add: (product: Product, finish: string, colour: string, material: string, quantity: number) => void;
  adjust: (key: string, delta: number) => void;
  remove: (key: string) => void;
  toggle: (list: "wishlist" | "comparison", id: string) => void;
};
export const useShowroom = create<Showroom>()(persist(set => ({
  items: [], wishlist: [], comparison: [], panel: null,
  show: panel => set({ panel }),
  add: (p, finish, colour, material, quantity) => set(state => {
    const key = [p.id, finish, colour, material].join("|");
    const items = state.items.some(item => item.key === key)
      ? state.items.map(item => item.key === key ? { ...item, quantity: item.quantity + quantity } : item)
      : [...state.items, { key, id: p.id, finish, colour, material, quantity }];
    return { items, panel: "quote" };
  }),
  adjust: (key, delta) => set(state => ({ items: state.items.map(item => item.key === key ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item) })),
  remove: key => set(state => ({ items: state.items.filter(item => item.key !== key) })),
  toggle: (list, id) => set(state => ({ [list]: state[list].includes(id) ? state[list].filter(item => item !== id) : [...state[list], id] })),
}), { name: "forma-showroom", partialize: ({ items, wishlist, comparison }) => ({ items, wishlist, comparison }) }));

export const whatsapp = (message: string) => "https://wa.me/" + company.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(message);
export async function makePdf(title: string, lines: string[]) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF();
  doc.setFont("times", "bold").setFontSize(26).setTextColor("#9a482c").text(company.name, 18, 26);
  doc.setFont("helvetica", "bold").setFontSize(17).setTextColor("#1e1e1e").text(title, 18, 40, { maxWidth: 174 });
  doc.setFont("helvetica", "normal").setFontSize(11);
  let y = 57;
  for (const line of lines) {
    for (const row of doc.splitTextToSize(line.replaceAll("₹", "INR ").replaceAll("×", "x"), 174) as string[]) {
      if (y > 275) { doc.addPage(); y = 20; }
      doc.text(row, 18, y);
      y += 6;
    }
    y += 2;
  }
  doc.save(title.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".pdf");
}
