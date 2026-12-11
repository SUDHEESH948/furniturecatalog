"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Armchair, ArrowLeftRight, ArrowRight, Award, ChevronDown, Download, Headset, Heart, House, Images, LayoutGrid, Menu, MessageCircle, Phone, Printer, Search, Share2, ShieldCheck, ShoppingBag, Tag, Trash2, Truck, X, Wrench } from "lucide-react";
import { catalogs, company, money, offers, productMatches, products, projects } from "./data";
import { makePdf, useShowroom, whatsapp } from "./showroom";

export function WhatsApp({ text = "Hello, I’d like to enquire about the FORMA furniture catalog.", children = "WhatsApp Inquiry", className = "button" }: { text?: string; children?: ReactNode; className?: string }) {
  return <a className={className} href={whatsapp(text)} target="_blank" rel="noreferrer" aria-label={typeof children === "string" ? children : "WhatsApp inquiry"}><MessageCircle size={19}/>{children}</a>;
}
export function Share({ label = "Share", title = company.name, path }: { label?: string; title?: string; path?: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = path ? new URL(path, window.location.origin).href : window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) window.prompt("Copy this link", url);
    }
  }
  return <button className="button" onClick={share} aria-label={label || "Share catalog"} title={label || "Share catalog"}><Share2 size={17}/>{copied ? "Copied" : label}</button>;
}
export function Tabs({ active }: { active: string }) {
  return <nav className="tabs wrap" aria-label="Showroom sections">{[[LayoutGrid,"Catalogs",catalogs.length,"/catalogs"],[Images,"Projects",projects.length,"/projects"],[Tag,"Offers",offers.length,"/offers"]].map(([Icon, name, count, href]) => {
    const TabIcon = Icon as typeof LayoutGrid;
    return <Link key={String(name)} href={String(href)} aria-current={active === name ? "page" : undefined}><TabIcon size={25}/>{String(name)} ({String(count)})</Link>;
  })}</nav>;
}
const services = [[Truck,"Pan India Delivery"],[Wrench,"Customisation Available"],[ShieldCheck,"Quality Craftsmanship"],[Award,"Warranty & After-Sales"],[Headset,"Expert Support"]] as const;
export function Chrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  const {items, wishlist, panel, show} = useShowroom();
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const results = query.trim() ? products.filter(p => productMatches(p, query)).slice(0, 6) : [];
  return <>
    <header>
      <div className="masthead wrap">
        <Link className="brand" href="/"><Armchair size={40} strokeWidth={1.25}/><span><strong>{company.name}</strong><small>{company.descriptor}</small></span></Link>
        <span className="tagline">{company.tagline}</span>
        <form className="global-search" onSubmit={e => { e.preventDefault(); setSearchOpen(true); }}>
          <Search size={18}/><input aria-label="Search furniture" placeholder="Search furniture, SKU or material..." type="search" value={query} onFocus={() => setSearchOpen(true)} onBlur={e => { if (!e.currentTarget.form?.contains(e.relatedTarget)) setSearchOpen(false); }} onChange={e => { setQuery(e.target.value); setSearchOpen(true); }}/>
          {searchOpen && query.trim() && <div className="search-results">{results.map(p => <Link key={p.id} href={"/products/" + p.id} onClick={() => { setSearchOpen(false); setQuery(""); }}><span>{p.name}</span><small>{p.sku}</small></Link>)}{!results.length && <p>No matching furniture.</p>}</div>}
        </form>
        <div className="header-actions">
          <button className="header-icon desktop" onClick={() => show("wishlist")}><Heart/><span>Wishlist</span><b>{wishlist.length}</b></button>
          <button className="header-icon desktop" onClick={() => show("compare")}><ArrowLeftRight/><span>Compare</span></button>
          <button className="header-icon" onClick={() => show("quote")}><ShoppingBag/><span>Quote</span><b>{items.reduce((sum, i) => sum + i.quantity, 0)}</b></button>
          <div className="contact-actions desktop">{company.phone ? <a className="button" href={"tel:" + company.phone}><Phone size={17}/>Call Us</a> : <button className="button" onClick={() => setContact(true)}><Phone size={17}/>Call Us</button>}<WhatsApp className="button green">WhatsApp</WhatsApp><Share label="" path="/"/></div>
        </div>
      </div>
      <nav className="secondary-nav wrap" aria-label="Catalog categories">
        <details><summary><Menu size={18}/> All Catalogs <ChevronDown size={14}/></summary><div className="nav-menu"><Link href="/catalogs">Browse all catalogs</Link>{catalogs.map(c => <Link key={c.id} href={"/catalogs/" + c.id}>{c.name}</Link>)}</div></details>
        {catalogs.slice(0,5).map(c => <div className="category-nav" key={c.id}><Link href={"/catalogs/" + c.id}>{c.name}<ChevronDown size={14}/></Link><div className="nav-menu">{c.collections.map(s => <Link key={s.id} href={"/catalogs/" + c.id + "/" + s.id}>{s.name}</Link>)}</div></div>)}
        <details><summary>More <ChevronDown size={14}/></summary><div className="nav-menu">{catalogs.slice(5).map(c => <Link key={c.id} href={"/catalogs/" + c.id}>{c.name}</Link>)}</div></details>
        <div className="nav-end"><Link href="/projects">Projects</Link><Link href="/offers">Offers</Link><Link href="/catalogs/custom-furniture">Custom Furniture</Link></div>
      </nav>
    </header>
    <main>{children}</main>
    <footer><div className="services">{services.map(([Icon,label]) => <span key={label}><Icon size={26} strokeWidth={1.35}/>{label}</span>)}</div><p>FORMA. Digital showroom · Demonstration products, pricing and projects</p></footer>
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {[[House,"Home","/"],[LayoutGrid,"Catalogs","/catalogs"],[Images,"Projects","/projects"],[Tag,"Offers","/offers"]].map(([Icon, label, href]) => { const NavIcon = Icon as typeof House; const url = String(href); return <Link key={url} href={url} aria-current={(url === "/" ? path === url : path.startsWith(url) || (url === "/catalogs" && path.startsWith("/products"))) && !panel ? "page" : undefined}><NavIcon size={19}/>{String(label)}</Link>; })}
      <button aria-current={panel === "quote" ? "page" : undefined} onClick={() => show("quote")}><ShoppingBag size={19}/>Quote</button>
    </nav>
    <WhatsApp className="floating-whatsapp">{null}</WhatsApp>
    <AnimatePresence>{panel && <Panel key={panel} mode={panel}/>}</AnimatePresence>
    {contact && <dialog open className="contact-dialog"><button className="icon close" aria-label="Close" onClick={() => setContact(false)}><X/></button><h2>Contact FORMA.</h2><p>A showroom phone number has yet to be configured for this demonstration.</p><WhatsApp/></dialog>}
  </>;
}
function Panel({ mode }: { mode: "quote" | "wishlist" | "compare" }) {
  const {items, wishlist, comparison, show, adjust, remove, toggle} = useShowroom();
  const [step, setStep] = useState<"items" | "form" | "summary">("items");
  const [customer, setCustomer] = useState<Record<string, string>>({});
  const rows = items.flatMap(i => {
    const product = products.find(p => p.id === i.id);
    return product ? [{...i, product}] : [];
  });
  const total = rows.reduce((sum, row) => sum + (row.product.price ?? 0) * row.quantity, 0);
  const totalLabel = rows.some(row => row.product.price === null) ? "Estimated total (priced items)" : "Estimated total";
  const lines = [...Object.entries(customer).map(([label, value]) => label + ": " + (value || "—")), ...rows.map(({product, quantity, finish, colour, material}) => product.name + " (" + product.sku + ") · " + material + " / " + finish + " / " + colour + " · Qty " + quantity + " · " + money(product.price === null ? null : product.price * quantity)), totalLabel + ": " + money(total), "Demonstration pricing"];
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCustomer(Object.fromEntries(Array.from(new FormData(event.currentTarget), ([label, value]) => [label, String(value).trim()])));
    setStep("summary");
  }
  return <motion.div className="scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => show(null)}>
    <motion.aside className="drawer" role="dialog" aria-modal="true" aria-label={mode} initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{duration:.24}} onClick={e => e.stopPropagation()} onKeyDown={e => { if(e.key === "Escape") show(null); }}>
      <div className="drawer-head"><h2>{mode === "quote" ? "Your Quotation" : mode === "compare" ? "Compare Furniture" : "Your Wishlist"}</h2><button autoFocus className="icon" aria-label="Close drawer" onClick={() => show(null)}><X/></button></div>
      {mode !== "quote" ? <div className="drawer-body">{(mode === "compare" ? comparison : wishlist).length === 0 && <p>No furniture saved here yet.</p>}{products.filter(p => (mode === "compare" ? comparison : wishlist).includes(p.id)).map(p => <article className="quote-item" key={p.id}><Image src={p.images[0]} alt="" width={90} height={74}/><div><Link onClick={() => show(null)} href={"/products/" + p.id}><strong>{p.name}</strong></Link><small>{p.material} · {p.dimensions}</small><b>{money(p.price)}</b></div><button className="icon" aria-label={"Remove " + p.name} onClick={() => toggle(mode === "compare" ? "comparison" : "wishlist", p.id)}><Trash2 size={16}/></button></article>)}</div> :
        step === "items" ? <><div className="drawer-body">{!rows.length && <p>Your quotation is empty. Add a piece from the catalog to get started.</p>}{rows.map(({key,product,quantity,finish,colour,material}) => <article className="quote-item" key={key}><Image src={product.images[0]} alt="" width={90} height={74}/><div><Link onClick={() => show(null)} href={"/products/" + product.id}><strong>{product.name}</strong></Link><small>{product.sku} · {material}<br/>{finish} · {colour}</small><small>{money(product.price)} per piece</small><div className="qty"><button aria-label="Decrease quantity" onClick={() => adjust(key,-1)}>−</button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => adjust(key,1)}>+</button></div><b>{money(product.price === null ? null : product.price * quantity)}</b></div><button className="icon" aria-label={"Remove " + product.name} onClick={() => remove(key)}><Trash2 size={16}/></button></article>)}</div><div className="drawer-foot"><div className="spread"><span>{totalLabel}</span><strong>{money(total)}</strong></div><button className="button primary" disabled={!rows.length} onClick={() => setStep("form")}>Request Quotation <ArrowRight size={17}/></button></div></> :
        step === "form" ? <form className="drawer-body quote-form" onSubmit={submit}><button type="button" className="text-button" onClick={() => setStep("items")}>← Back to quote</button>{[["Name","text"],["Phone","tel"],["Email","email"]].map(([label,type]) => <label key={label}>{label}<input name={label} type={type} defaultValue={customer[label]} required/></label>)}<label>Address<textarea name="Address" defaultValue={customer.Address} required/></label><label>Additional requirements<textarea name="Additional requirements" defaultValue={customer["Additional requirements"]}/></label><button className="button primary">Generate Summary</button></form> :
        <div className="drawer-body"><div className="print-summary"><h3>Quotation Summary</h3>{lines.map((line,i) => <p key={i}>{line}</p>)}</div><div className="actions"><button className="button" onClick={() => window.print()}><Printer size={17}/>Print</button><button className="button" onClick={() => void makePdf("Furniture Quotation",lines)}><Download size={17}/>Download PDF</button><WhatsApp text={["FORMA. Furniture Quotation",...lines].join("\n")}>Share via WhatsApp</WhatsApp><button className="text-button" onClick={() => setStep("form")}>Edit details</button></div></div>}
    </motion.aside>
  </motion.div>;
}
