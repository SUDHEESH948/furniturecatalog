"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, Download, Heart, House, Maximize, Search, ShoppingBag, SlidersHorizontal, Truck, Wrench, ShieldCheck, ArrowLeftRight, X } from "lucide-react";
import { catalogs, colours, findProducts, finishes, mainCatalogs, matches, money, offers, photo, productMatches, products, projectCategories, projects, type Catalog, type Product, type Project } from "./data";
import { Share, Tabs, WhatsApp } from "./chrome";
import { makePdf, useShowroom } from "./showroom";

export function Picture({ src, alt = "", className = "", priority = false, sizes = "(max-width: 720px) 100vw, (max-width: 1200px) 50vw, 33vw" }: { src: string; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  return <div className={"picture " + (src.startsWith("/photos/wimage/") ? "white-product-image " : "") + className}><Image fill src={src} alt={alt} preload={priority} sizes={sizes} quality={95}/></div>;
}
export function Crumbs({ parts }: { parts: [string, string?][] }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><Link href="/" aria-label="Home"><House size={16}/></Link>{parts.map(([label,href]) => <span key={label}><ChevronRight size={13}/>{href ? <Link href={href}>{label}</Link> : label}</span>)}</nav>;
}
const heroSlides = [
  { title: "Furniture for Inspired Spaces.", description: "Explore thoughtfully crafted furniture for homes, offices and commercial spaces.", image: photo("hero"), label: "Explore Catalogs", href: "/catalogs" },
  { title: "Considered Living.", description: "Discover warm finishes and enduring materials, from the first detail to the whole room.", image: photo("room-2"), label: "Explore Dining Room", href: "/catalogs/dining-room" },
  { title: "Spaces with Character.", description: "Explore furniture and interiors shaped around the way people live and work.", image: photo("room-3"), label: "Explore Projects", href: "/projects" },
];
export function Home() {
  const [slide,setSlide] = useState(0);
  const current = heroSlides[slide];
  return <><section className="hero"><Picture src={current.image} priority={slide === 0} className={slide ? "alternate-hero" : ""} sizes="100vw"/><div className="hero-content wrap"><h1>{current.title}</h1><p>{current.description}</p><div className="actions"><Link className="button primary" href={current.href}>{current.label}<ArrowRight size={19}/></Link><WhatsApp/></div><div className="dots" aria-label="Showroom slides">{heroSlides.map((item,i) => <button title={item.title} key={item.title} aria-label={item.title} aria-pressed={i === slide} onClick={() => setSlide(i)}/>)}</div></div></section><Tabs active="Catalogs"/><CatalogGrid/></>;
}
function Tile({ title, image, href, children, sizes = "(max-width: 720px) 50vw, (max-width: 1279px) 30vw, 17vw" }: { title: string; image: string; href: string; children: ReactNode; sizes?: string }) {
  return <Link className="tile" href={href}><Picture src={image} alt={title} sizes={sizes}/><div className="tile-body"><div><h3>{title}</h3><p>{children}</p></div><span className="tile-arrow"><ArrowRight size={15}/></span></div></Link>;
}
export function CatalogGrid() {
  return <section className="wrap catalog-section"><div className="section-title"><h2>Browse Our Catalogs</h2></div><div className="catalog-grid main-catalog-grid">{mainCatalogs.map(c => <Tile key={c.id} href={"/catalogs/" + c.id} image={c.image} title={c.name} sizes="(max-width: 560px) 50vw, (max-width: 1020px) 47vw, (max-width: 1279px) 30vw, 33vw">{c.collections.length} Collections · {findProducts(c.id).length} Products</Tile>)}</div></section>;
}
function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (query: string) => void; placeholder: string }) {
  return <label className="search-box"><Search size={17}/><input type="search" aria-label={placeholder} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)}/></label>;
}
export function CollectionPage({ catalog }: { catalog: Catalog }) {
  const [query,setQuery] = useState("");
  const path = "/catalogs/" + catalog.id;
  const all = findProducts(catalog.id);
  const collections = catalog.collections.filter(c => matches(c.name,query) || all.some(p => p.collection === c.id && productMatches(p,query)));
  return <div className="wrap inner"><Crumbs parts={[["Catalogs","/catalogs"],[catalog.name]]}/><Link className="back" href="/catalogs"><ArrowLeft size={16}/> All catalogs</Link><div className="category-hero"><Picture src={catalog.image} alt={catalog.name} priority/><div><h1>{catalog.name}</h1><p>{catalog.collections.length} Collections · {all.length} Products</p><div className="actions"><Share label="Share Catalog"/><button className="button" onClick={() => void makePdf(catalog.name + " Catalog",["Demonstration catalog",...catalog.collections.flatMap(c => [c.name,...all.filter(p => p.collection === c.id).map(p => p.name + " · " + p.sku + " · " + money(p.price))])])}><Download size={17}/>Download Catalog PDF</button></div></div></div><div className="section-title"><h2>Explore Collections</h2><SearchBox value={query} onChange={setQuery} placeholder="Search within catalog"/></div><div className="catalog-grid collection-grid">{collections.map(c => <Tile key={c.id} href={path + "/" + c.id} image={c.image} title={c.name}>{findProducts(catalog.id,c.id).length} Products</Tile>)}</div>{!collections.length && <p>No collections match your search.</p>}</div>;
}
const productPath = (product: Product) => "/products/" + product.id;
function Price({ product }: { product: Product }) {
  return <div className="price"><strong>{money(product.price)}</strong>{product.original && product.price !== null && <><del>{money(product.original)}</del><span className="discount">{Math.round((1-product.price/product.original)*100)}% OFF</span></>}</div>;
}
function Swatches({ options, selected, onSelect }: { options: typeof finishes; selected?: string; onSelect?: (name: string) => void }) {
  return <div className="swatches">{options.map(option => onSelect ? <button key={option.name} title={option.name} aria-label={option.name} aria-pressed={option.name === selected} onClick={() => onSelect(option.name)} style={{background:option.color}}/> : <span key={option.name} title={option.name} style={{background:option.color}}/>)}</div>;
}
export function ProductCard({ product }: { product: Product }) {
  const [quick, setQuick] = useState(false);
  const add = useShowroom(s => s.add);
  return <article className="product-card"><Link className="product-photo" href={productPath(product)}><Picture src={product.images[0]} alt={product.name}/>{product.images[1] && <Picture className="second-photo" src={product.images[1]}/>}</Link><div className="product-card-body"><div className="spread"><small>{product.sku}</small><Stock product={product}/></div><h3><Link href={productPath(product)}>{product.name}</Link></h3><p>{product.material} · {product.dimensions}</p><Swatches options={finishesFor(product)}/><Price product={product}/><div className="actions"><button className="button primary" onClick={() => add(product,finishesFor(product)[0].name,colours[0].name,product.material,1)}><ShoppingBag size={16}/>Add to Quote</button><button className="button" onClick={() => setQuick(true)}>Quick View</button><WhatsApp text={"I'd like to enquire about " + product.name + " (" + product.sku + ")."}>{null}</WhatsApp></div></div>{quick && <Modal close={() => setQuick(false)} label={product.name}><Picture src={product.images[0]} alt={product.name}/><h2>{product.name}</h2><p>{product.description}</p><Price product={product}/><Link className="button primary" href={productPath(product)}>View Product <ArrowRight size={16}/></Link></Modal>}</article>;
}
export function Listing({ catalog, collection }: { catalog: Catalog; collection: Catalog["collections"][number] }) {
  const [query,setQuery] = useState("");
  const [material,setMaterial] = useState("");
  const [finish,setFinish] = useState("");
  const [stock,setStock] = useState("");
  const [min,setMin] = useState("");
  const [max,setMax] = useState("");
  const [sort,setSort] = useState("");
  const [open,setOpen] = useState(true);
  const [mobile,setMobile] = useState(false);
  const all = findProducts(catalog.id,collection.id);
  const list = all.filter(p => productMatches(p,query) && (!material || p.material === material) && (!finish || finishesFor(p).some(option => option.name === finish)) && (!stock || p.stock === (stock === "in")) && ((!min && !max) || (p.price !== null && (!min || p.price >= Number(min)) && (!max || p.price <= Number(max)))));
  if (sort === "az") list.sort((a,b) => a.name.localeCompare(b.name));
  if (sort === "asc") list.sort((a,b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === "desc") list.sort((a,b) => (b.price ?? -Infinity) - (a.price ?? -Infinity));
  const filters = <><h3>Filters</h3><label>Material<select value={material} onChange={e => setMaterial(e.target.value)}><option value="">All materials</option>{[...new Set(all.map(p => p.material))].map(m => <option key={m}>{m}</option>)}</select></label><label>Finish</label><Swatches options={finishes} selected={finish} onSelect={name => setFinish(name === finish ? "" : name)}/><small>{finish || "All finishes"}</small><label>Price range (INR)</label><div className="actions"><input aria-label="Minimum price" type="number" min="0" placeholder="Min" value={min} onChange={e => setMin(e.target.value)}/><input aria-label="Maximum price" type="number" min="0" placeholder="Max" value={max} onChange={e => setMax(e.target.value)}/></div><label>Availability<select value={stock} onChange={e => setStock(e.target.value)}><option value="">Any availability</option><option value="in">In stock</option><option value="out">Made to order</option></select></label><button className="text-button" onClick={() => {setMaterial("");setFinish("");setMin("");setMax("");setStock("");}}>Clear filters</button></>;
  return <div className="wrap inner"><Crumbs parts={[["Catalogs","/catalogs"],[catalog.name,"/catalogs/"+catalog.id],[collection.name]]}/><h1>{collection.name}</h1><p>{list.length} of {all.length} products</p><div className="listing-tools"><button className="button filter-desktop" onClick={() => setOpen(!open)} aria-expanded={open}><SlidersHorizontal size={17}/>{open ? "Hide Filters" : "Show Filters"}</button><button className="button filter-mobile" onClick={() => setMobile(true)}><SlidersHorizontal size={17}/>Filters</button><SearchBox value={query} onChange={setQuery} placeholder="Search this collection"/><select aria-label="Sort products" value={sort} onChange={e => setSort(e.target.value)}><option value="">Featured</option><option value="asc">Price: low to high</option><option value="desc">Price: high to low</option><option value="az">Name: A to Z</option></select></div><div className={"listing " + (open ? "with-filters" : "")}>{open && <aside className="filters">{filters}</aside>}<div>{list.length ? <div className="product-grid">{list.map(p => <ProductCard key={p.id} product={p}/>)}</div> : <p>No products match your filters.</p>}</div></div>{mobile && <Modal close={() => setMobile(false)} label="Product filters" className="filter-dialog"><div className="filters">{filters}<button className="button primary" onClick={() => setMobile(false)}>Show {list.length} products</button></div></Modal>}</div>;
}
function Modal({ close, label, children, className = "" }: { close: () => void; label: string; children: ReactNode; className?: string }) {
  return <div className="scrim centered" onClick={close}><section className={"modal " + className} role="dialog" aria-modal="true" aria-label={label} onClick={e => e.stopPropagation()} onKeyDown={e => { if (e.key === "Escape") close(); }}><button className="icon close" autoFocus aria-label="Close dialog" onClick={close}><X/></button>{children}</section></div>;
}
function Stock({ product }: { product: Product }) { return <span className={"stock " + (product.stock ? "in" : "")}>{product.stock ? "In Stock" : "Made to Order"}</span>; }
function finishesFor(product: Product) { return product.name.startsWith("Oslo Three") || !product.stock ? finishes : product.material === "Engineered Wood" || product.material === "Leather" ? finishes.slice(1) : finishes.slice(0,2); }
const detailTabs = ["Product Details","Specifications","Dimensions","Care & Maintenance","Assembly"];
export function ProductDetail({ product }: { product: Product }) {
  const { add, toggle, wishlist, comparison } = useShowroom();
  const [angle,setAngle] = useState(0);
  const [fullscreen,setFullscreen] = useState(false);
  const options = finishesFor(product);
  const [finish,setFinish] = useState(options[0].name);
  const [colour,setColour] = useState(colours[0].name);
  const [material,setMaterial] = useState(product.material);
  const [quantity,setQuantity] = useState(1);
  const [tab,setTab] = useState(detailTabs[0]);
  const catalog = catalogs.find(c => c.id === product.catalog)!;
  const collection = catalog.collections.find(c => c.id === product.collection)!;
  const listing = "/catalogs/" + catalog.id + "/" + collection.id;
  const inquiry = "Hello, I’d like to enquire about " + product.name + " (" + product.sku + "), " + material + ", " + finish + ", " + colour + ", quantity " + quantity + ".";
  const specs = [["Material",material],["Wood type",product.wood],["Dimensions (W × D × H)",product.dimensions],["Finish",finish],["Colour",colour],["Warranty",product.warranty],["Assembly","Minor assembly may be required"]];
  const related = product.sku === "FL-SOF-1034" ? ["Luna Two-Seater Sofa","Oslo Lounge Chair","Terra Coffee Table","Linea Sideboard"].flatMap(name => products.find(p => p.name === name) ?? []) : [...findProducts(catalog.id,collection.id),...findProducts(catalog.id).filter(p => p.collection !== collection.id)].filter(p => p.id !== product.id).slice(0,4);
  function changeAngle(delta: number) { setAngle(i => (i + delta + product.images.length) % product.images.length); }
  return <div className="wrap inner product-page"><Crumbs parts={[["Catalogs","/catalogs"],[catalog.name,"/catalogs/"+catalog.id],[collection.name,listing],[product.name]]}/><div className="product-layout"><div className="product-gallery"><div className="thumbs">{product.images.length > 1 && <><button className="icon" aria-label="Previous image" onClick={() => changeAngle(-1)}><ChevronLeft size={17}/></button>{product.images.map((src,i) => <button key={src} aria-label={"View angle " + (i+1)} aria-pressed={i === angle} onClick={() => setAngle(i)}><Image src={src} alt="" width={96} height={70} loading="eager"/></button>)}<button className="icon" aria-label="Next image" onClick={() => changeAngle(1)}><ChevronRight size={17}/></button></>}</div><div className="main-shot"><Picture src={product.images[angle]} alt={product.name} priority/><button className="icon expand" aria-label="Open fullscreen gallery" onClick={() => setFullscreen(true)}><Maximize size={19}/></button></div></div>
  <div className="product-info"><div className="actions"><Stock product={product}/><small>SKU: {product.sku}</small></div><h1>{product.name}</h1><p className="product-trail">{catalog.name} <ChevronRight size={14}/> {collection.name}</p><p>{product.description}</p><Price product={product}/><div className="option-group"><strong>Material</strong> <span>{material}</span><div className="actions">{(product.name === "Oslo Three-Seater Sofa" ? ["Fabric","Leather","Solid Wood"] : [product.material]).map(m => <button className="button" aria-pressed={material === m} key={m} onClick={() => setMaterial(m)}>{m}</button>)}</div></div><div className="variant-options"><div className="option-group"><strong>Finish</strong> <span>{finish}</span><Swatches options={options} selected={finish} onSelect={setFinish}/></div><div className="option-group"><strong>Fabric Colour</strong> <span>{colour}</span><Swatches options={colours} selected={colour} onSelect={setColour}/></div></div><div className="actions quantity-row"><strong>Quantity</strong><div className="qty"><button aria-label="Decrease quantity" onClick={() => setQuantity(q => Math.max(1,q-1))}>−</button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => setQuantity(q => q+1)}>+</button></div></div><div className="actions product-cta"><button className="button primary" onClick={() => add(product,finish,colour,material,quantity)}><ShoppingBag size={18}/>Add to Quote</button><WhatsApp text={inquiry}/></div><div className="actions product-tools"><button className="button" aria-pressed={wishlist.includes(product.id)} onClick={() => toggle("wishlist",product.id)}><Heart size={17}/>{wishlist.includes(product.id) ? "Saved" : "Wishlist"}</button><button className="button" aria-pressed={comparison.includes(product.id)} onClick={() => toggle("comparison",product.id)}><ArrowLeftRight size={17}/>Compare</button><Share title={product.name}/><button className="button" onClick={() => void makePdf(product.name + " Specifications",[product.sku,product.description,...specs.map(([label,value]) => label + ": " + value)])}><Download size={17}/>Download Specification</button></div></div>
  <aside className="delivery"><div><Truck/><span><strong>Delivery</strong>Pan India Delivery</span></div><div><Wrench/><span><strong>Installation</strong>Professional installation</span></div><div><ShieldCheck/><span><strong>Warranty</strong>{product.warranty}</span></div><div><SlidersHorizontal/><span><strong>Customisation</strong>{product.custom ? "Size, material and finish options available" : "Standard configuration"}</span></div>{product.custom && <section><h3>Need a custom size or finish?</h3><WhatsApp text={inquiry + " I’m interested in customisation."}>Enquire for Customisation</WhatsApp></section>}</aside></div>
  <div className="details-tabs" role="group" aria-label="Product information">{detailTabs.map(t => <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
  <div className="detail-panels">{tab === detailTabs[0] && <section><h3>About This Product</h3><p>{product.description}</p>{["Considered proportions","Tactile finishes",product.custom ? "Custom options available" : "Standard configuration"].map(label => <p className="check" key={label}><Check size={15}/>{label}</p>)}</section>}{(tab === detailTabs[0] || tab === detailTabs[1]) && <section><h3>Key Specifications</h3><dl>{specs.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>}{(tab === detailTabs[0] || tab === detailTabs[2]) && <section><h3>Product Dimensions</h3><Dimensions product={product}/></section>}{tab === detailTabs[3] && <section><h3>Care & Maintenance</h3><p>Dust with a soft cloth and keep the piece out of prolonged direct sunlight. Blot spills promptly and use a cleaner suitable for {material.toLowerCase()}.</p></section>}{tab === detailTabs[4] && <section><h3>Assembly</h3><p>Minor assembly may be required. Ask the showroom about installation during your enquiry.</p></section>}</div>
  <div className="section-title"><h2>Related Products</h2><Link href={listing}>View All <ArrowRight size={17}/></Link></div><div className="related">{related.map(p => <Link className="related-card" key={p.id} href={productPath(p)}><Image src={p.images[0]} alt="" width={130} height={85}/><div><strong>{p.name}</strong><Price product={p}/></div></Link>)}</div>
  {fullscreen && <Modal close={() => setFullscreen(false)} label={product.name + " gallery"} className="gallery-modal"><Picture src={product.images[angle]} alt={product.name}/><div className="gallery-controls"><button className="icon" aria-label="Previous image" onClick={() => changeAngle(-1)}><ChevronLeft/></button>{angle+1} / {product.images.length}<button className="icon" aria-label="Next image" onClick={() => changeAngle(1)}><ChevronRight/></button></div></Modal>}</div>;
}
function Dimensions({ product }: { product: Product }) {
  const [width, depth, height] = product.dimensions.replace(" cm", "").split(" × ");
  return <div className="dimension-chart" aria-label={product.dimensions + " (width, depth, height)"}><div className="width-measure">{width} cm</div><div className="height-measure">{height} cm</div><Picture src={product.images[2] ?? product.images[0]} alt={product.name}/><div className="depth-measure">{depth} cm</div></div>;
}
export function ProjectIndex() {
  const [category,setCategory] = useState("");
  return <><Tabs active="Projects"/><div className="wrap inner"><h1>Projects</h1><div className="pills actions">{["",...projectCategories].map(c => <button className="button" key={c} aria-pressed={c === category} onClick={() => setCategory(c)}>{c || "All Projects"}</button>)}</div><div className="project-grid">{projects.filter(p => !category || p.category === category).map(p => <article className="project-card" key={p.id}><Link href={"/projects/"+p.id}><Picture src={p.images[0]} alt={p.name}/></Link><div><small>{p.category} · {p.location}</small><h2>{p.name}</h2><p>{p.description}</p><Link className="button" href={"/projects/"+p.id}>View Project <ArrowRight size={17}/></Link></div></article>)}</div></div></>;
}
export function ProjectDetail({ project }: { project: Project }) {
  const [angle,setAngle] = useState(0);
  return <div className="wrap inner"><Crumbs parts={[["Projects","/projects"],[project.name]]}/><div className="section-title"><div><small>{project.category} · {project.location}</small><h1>{project.name}</h1></div><WhatsApp text={"I’d like to enquire about " + project.name + "."}/></div><Picture className="project-hero" src={project.images[angle]} alt={project.name} priority sizes="100vw"/><div className="project-thumbs actions">{project.images.map((src,i) => <button className="button" key={src} aria-label={"View project photo " + (i+1)} aria-pressed={i === angle} onClick={() => setAngle(i)}><Image src={src} width={100} height={70} alt=""/></button>)}</div><p>{project.description}</p><div className="section-title"><h2>Furniture Used</h2></div><div className="product-grid">{project.furniture.map(p => <ProductCard key={p.id} product={p}/>)}</div></div>;
}
export function OfferIndex() {
  return <><Tabs active="Offers"/><div className="wrap inner"><h1>Featured Offers</h1><p>{offers.length} pieces with showroom pricing.</p><div className="product-grid">{offers.map(p => <ProductCard key={p.id} product={p}/>)}</div></div></>;
}
