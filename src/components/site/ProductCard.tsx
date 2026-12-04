import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { catName, inr, waLink, type Product } from "@/lib/data";
import { Img } from "./Img";
import { BagIcon, CloseIcon, EyeIcon, HeartIcon, WhatsAppIcon } from "./Icons";

export const productWa = (p: Product, extra = "") =>
  waLink(`Hello Vastrakala! I'm interested in "${p.name}" (${p.id}) – ${inr(p.price)}.${extra} Please share more details.`);

export function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish, addToCart, categories, hydrated, notify } = useStore();
  const [quick, setQuick] = useState(false);
  const wished = hydrated && wishlist.includes(p.id);
  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-secondary">
        <Link to="/product/$id" params={{ id: p.id }} aria-label={p.name}>
          <Img src={p.images[0]} alt={p.name} className="h-full w-full object-cover group-hover:scale-105" />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {p.newArrival && <span className="rounded-sm bg-background/95 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-widest text-primary">New Arrival</span>}
          {p.bestseller && <span className="rounded-sm bg-primary px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-widest text-primary-foreground">Bestseller</span>}
          {!p.available && <span className="rounded-sm bg-foreground/80 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-widest text-background">Out of stock</span>}
        </div>
        <button onClick={() => { toggleWish(p.id); notify(wished ? "Removed from wishlist" : "Saved to wishlist"); }} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wished}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/95 shadow-soft transition-colors ${wished ? "text-primary" : "text-foreground hover:text-primary"}`}>
          <HeartIcon size={18} fill={wished ? "currentColor" : "none"} />
        </button>
        <div className="absolute inset-x-3 bottom-3 grid grid-cols-2 gap-2 transition-all duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100">
          <button onClick={() => setQuick(true)} className="flex items-center justify-center gap-1.5 rounded-sm bg-background/95 py-2 text-[0.68rem] font-semibold uppercase tracking-wider text-foreground hover:bg-background"><EyeIcon size={15} />Quick View</button>
          <Link to="/product/$id" params={{ id: p.id }} className="flex items-center justify-center rounded-sm bg-background/95 py-2 text-[0.68rem] font-semibold uppercase tracking-wider text-foreground hover:bg-background">View Details</Link>
        </div>
      </div>
      <div className="flex flex-1 flex-col pt-4">
        <p className="text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{catName(p.category, categories)}</p>
        <Link to="/product/$id" params={{ id: p.id }} className="mt-1 font-serif text-lg leading-snug text-foreground hover:text-primary">{p.name}</Link>
        <p className="mt-1.5 flex items-baseline gap-2"><span className="font-semibold text-primary">{inr(p.price)}</span>{p.mrp ? <span className="text-sm text-muted-foreground line-through">{inr(p.mrp)}</span> : null}</p>
        <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
          <button disabled={!p.available} onClick={() => addToCart(p.id, 1, p.variants[0])} className="flex items-center justify-center gap-2 rounded-sm bg-primary py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-wine disabled:opacity-50"><BagIcon size={16} />Add to Cart</button>
          <a href={productWa(p)} target="_blank" rel="noreferrer" aria-label={`WhatsApp enquiry for ${p.name}`} className="grid w-11 place-items-center rounded-sm border border-success text-success transition-colors hover:bg-success hover:text-primary-foreground"><WhatsAppIcon size={18} /></a>
        </div>
      </div>
      {quick && <QuickView p={p} onClose={() => setQuick(false)} />}
    </article>
  );
}

function QuickView({ p, onClose }: { p: Product; onClose: () => void }) {
  const { addToCart, categories } = useStore();
  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`Quick view: ${p.name}`}>
      <button className="absolute inset-0 bg-foreground/50" aria-label="Close quick view" onClick={onClose} />
      <div className="relative grid max-h-[90vh] w-full max-w-3xl overflow-auto rounded-md bg-background shadow-lift animate-fade-up sm:grid-cols-2">
        <Img src={p.images[0]} alt={p.name} className="aspect-[4/5] h-full w-full object-cover" />
        <div className="flex flex-col p-6 sm:p-8">
          <button onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background"><CloseIcon /></button>
          <p className="eyebrow">{catName(p.category, categories)}</p>
          <h3 className="mt-2 text-2xl">{p.name}</h3>
          <p className="mt-3 text-xl font-semibold text-primary">{inr(p.price)}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          <p className="mt-3 text-sm"><span className="text-muted-foreground">Fabric:</span> {p.fabric}</p>
          <div className="mt-auto grid gap-2 pt-6">
            <button disabled={!p.available} onClick={() => { addToCart(p.id, 1, p.variants[0]); onClose(); }} className="rounded-sm bg-primary py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground hover:bg-wine disabled:opacity-50">Add to Cart</button>
            <Link to="/product/$id" params={{ id: p.id }} className="rounded-sm border border-primary py-3 text-center text-xs font-semibold uppercase tracking-wider text-primary hover:bg-secondary">View Full Details</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
