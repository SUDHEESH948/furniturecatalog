export const company = { name: "FORMA.", descriptor: "Furniture & Interiors", tagline: "Furniture for Inspired Spaces", phone: "", whatsapp: "", demo: true };
export const slug = (name: string) => name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const photo = (name: string) => "/photos/" + name + ".webp";
const groups = [
  ["Living Room", "Sofas|Sofa Sets|Sectional Sofas|Recliners|Lounge Chairs|Accent Chairs|Coffee Tables|Side Tables|TV Units|Ottomans"],
  ["Bedroom", "Single Beds|Double Beds|Queen Beds|King Beds|Storage Beds|Bedside Tables|Dressing Tables|Chest of Drawers"],
  ["Dining Room", "Dining Tables|Dining Chairs|Dining Sets|Dining Benches|Bar Stools|Crockery Units|Sideboards"],
  ["Home Office", "Study Tables|Computer Desks|Office Chairs|Executive Chairs|Bookshelves|Filing Cabinets"],
  ["Outdoor & Garden", "Garden Chairs|Outdoor Sofas|Patio Tables|Swing Chairs|Sun Loungers|Garden Benches"],
  ["Storage & Organisation", "Shoe Racks|Storage Cabinets|Display Cabinets|Wall Shelves|Storage Benches|Multipurpose Cabinets"],
  ["Kids Furniture", "Kids Beds|Bunk Beds|Study Desks|Kids Chairs|Kids Wardrobes|Toy Storage|Baby Cribs"],
  ["Commercial Furniture", "Workstations|Conference Tables|Reception Desks|Waiting Chairs|Restaurant Furniture|Hotel Furniture"],
  ["Kitchen Furniture", "Modular Kitchens|Kitchen Cabinets|Kitchen Islands|Pantry Units|Kitchen Trolleys|Breakfast Counters"],
  ["Wardrobes & Closets", "Sliding Wardrobes|Hinged Wardrobes|Walk-in Closets|Two-Door Wardrobes|Three-Door Wardrobes|Modular Wardrobes"],
  ["Home Décor & Accessories", "Mirrors|Floor Lamps|Table Lamps|Wall Décor|Rugs|Cushions|Planters|Decorative Shelves"],
  ["Custom Furniture", "Custom Sofas|Custom Beds|Custom Tables|Custom Cabinets|Bespoke Wooden Furniture|Made-to-Order Furniture"],
];
export const finishes = [{ name: "Natural", color: "#c8a680" }, { name: "Walnut", color: "#87563b" }, { name: "Smoked Oak", color: "#686055" }];
export const colours = [{ name: "Sand Beige", color: "#d6b99c" }, { name: "Warm Grey", color: "#bdb5aa" }, { name: "Stone", color: "#817970" }, { name: "Olive", color: "#79774b" }, { name: "Terracotta", color: "#a24f2b" }, { name: "Ink Blue", color: "#304b5d" }];
const bedroomCovers: Record<string, string> = {
  "single-beds": photo("bedroom-single-beds"),
  "double-beds": photo("bedroom-double-beds"),
  "queen-beds": photo("bedroom-queen-beds"),
  "king-beds": photo("bedroom-king-beds"),
  "storage-beds": photo("bedroom-storage-beds"),
  "bedside-tables": photo("bedroom-bedside-tables"),
  "dressing-tables": photo("bedroom-dressing-tables"),
  "chest-of-drawers": photo("bedroom-chest-of-drawers"),
};
export const catalogs = groups.map(([name, items], index) => {
  const id = slug(name);
  const collections = items.split("|").map(collectionName => {
    const collectionId = slug(collectionName);
    return { name: collectionName, id: collectionId, image: id === "bedroom" ? bedroomCovers[collectionId] : undefined };
  });
  return { name, id, image: photo("room-" + index), collections };
});
export type Catalog = typeof catalogs[number];
const featuredPieces: Record<string, { name: string; price: number; original: number; images: string[]; dimensions: string }> = {
  "0/0/0": { name: "Oslo Three-Seater Sofa", price: 48500, original: 56900, images: ["oslo-main", "sofa-1", "sofa-2", "sofa-3"], dimensions: "220 × 90 × 84 cm" },
  "0/0/1": { name: "Luna Two-Seater Sofa", price: 36500, original: 42900, images: ["related-0", "detail-0"], dimensions: "170 × 86 × 82 cm" },
  "0/4/0": { name: "Oslo Lounge Chair", price: 18500, original: 21900, images: ["related-1", "piece-0", "detail-0"], dimensions: "71 × 77 × 79 cm" },
  "0/6/0": { name: "Terra Coffee Table", price: 14900, original: 17900, images: ["related-2", "detail-11"], dimensions: "95 × 95 × 41 cm" },
  "2/6/0": { name: "Linea Sideboard", price: 32500, original: 38500, images: ["related-3", "piece-5", "detail-5"], dimensions: "160 × 44 × 79 cm" },
};
const studioNames = ["Oslo", "Luna", "Terra", "Linea", "Arden", "Siena"];
const singular = (name: string) => name.replace(/Shelves$/, "Shelf").replace(/Benches$/, "Bench").replace(/Wardrobes$/, "Wardrobe").replace(/([^s])s$/, "$1");
export const products = catalogs.flatMap((catalog, ci) => catalog.collections.flatMap((collection, si) => Array.from({ length: ci === 0 && si === 0 ? 6 : 2 }, (_, variant) => {
  const oslo = ci === 0 && si === 0 && variant === 0;
  const featured = featuredPieces[[ci, si, variant].join("/")];
  const name = featured?.name ?? studioNames[(ci + si + variant) % studioNames.length] + " " + singular(collection.name);
  const material = ci === 0 && si < 6 ? ["Fabric", "Leather"][variant % 2] : ci === 10 && si < 3 ? "Metal" : ci === 4 ? "Rattan" : ["Solid Wood", "Engineered Wood"][variant % 2];
  const price = ci === 11 ? null : featured?.price ?? 8500 + ci * 1700 + si * 3900 + variant * 8200;
  const offer = ci > 0 && ci <= 5 && si === 0 && variant === 0;
  const family = ci === 0 && si >= 6 ? (si <= 7 ? 11 : 5) : ci === 2 && si >= 5 ? 5 : ci;
  const familyImages = ["piece-" + family, "room-" + family, "detail-" + family];
  const images = collection.image ? [collection.image] : (featured?.images ?? (ci === 0 && si < 3 ? ["room-0", "sofa-3"] : variant % 2 ? [familyImages[1], familyImages[0], familyImages[2]] : familyImages)).map(photo);
  return { id: slug(name) + (oslo ? "" : "-" + ci + "-" + si + "-" + variant), name, sku: oslo ? "FL-SOF-1034" : "FL-" + (ci + 10) + (si + 10) + (variant + 10), catalog: catalog.id, collection: collection.id, images, material, wood: ci === 4 ? "Outdoor-grade teak" : variant % 2 ? "Engineered oak" : "Solid oak", dimensions: featured?.dimensions ?? (85 + si * 12 + ci * 4) + " × " + (45 + si * 4) + " × " + (70 + ci * 3) + " cm", price, original: featured?.original ?? (offer && price ? Math.round(price / .84 / 100) * 100 : null), stock: oslo || (ci + si + variant) % 4 !== 3, warranty: "12 months", custom: ci !== 10, description: oslo ? "A contemporary three-seater sofa with clean lines, deep seating and plush comfort. Natural textures and a tailored silhouette make it an easy fit for modern homes." : "Part of the " + catalog.name + " collection, the " + name + " is designed for everyday use with simple proportions and tactile finishes." };
})));
export type Product = typeof products[number];
export const offers = products.filter(product => product.original !== null);
export const money = (value: number | null) => value === null ? "Price on request" : "₹" + value.toLocaleString("en-IN");
export const findProducts = (catalog: string, collection?: string) => products.filter(p => p.catalog === catalog && (!collection || p.collection === collection));
export const matches = (text: string, query: string) => query.toLowerCase().trim().split(/\s+/).every(term => text.toLowerCase().includes(term));
export const productMatches = (p: Product, query: string) => matches([p.name, p.sku, p.material, p.catalog.replaceAll("-", " "), p.collection.replaceAll("-", " ")].join(" "), query);
const projectCategories = ["Residential", "Commercial", "Office", "Cafe & Restaurant", "Hospitality", "Custom Interiors"];
const projectNames = ["The Olive House", "The Edit Showroom", "Westline Studio", "Juniper Café", "The Courtyard Suites", "Oak & Earth Residence", "The Linen Apartment", "Common Ground", "The Loom Office", "Terrace Social", "The Garden Retreat", "Atelier House"];
const cities = ["Bengaluru", "Mumbai", "Pune", "Hyderabad", "Jaipur", "Delhi"];
const rooms = [0, 5, 3, 2, 1, 9, 6, 8, 7, 10, 4, 11];
export const projects = projectNames.map((name, i) => {
  const catalog = catalogs[rooms[i]];
  return { name, id: slug(name), category: projectCategories[i % 6], location: cities[i % 6], images: [catalog.image, photo("detail-" + rooms[i])], furniture: findProducts(catalog.id).slice(0, 3), description: "A concept for a " + projectCategories[i % 6].toLowerCase() + " space in " + cities[i % 6] + ", featuring " + catalog.name.toLowerCase() + " pieces, warm materials and a restrained palette." };
});
export type Project = typeof projects[number];
export { projectCategories };
