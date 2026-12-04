import { useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import type { Product } from "@/lib/data";
import { ProductCard } from "./ProductCard";
import { SearchIcon } from "./Icons";

type Init = { q?: string; category?: string; best?: boolean; sort?: string };
const SORTS = [
  { v: "popular", l: "Popular" }, { v: "newest", l: "Newest Arrivals" },
  { v: "low", l: "Price: Low to High" }, { v: "high", l: "Price: High to Low" },
];

export function Catalog({ scope, init = {} }: { scope?: (p: Product) => boolean; init?: Init }) {
  const { products, categories } = useStore();
  const base = useMemo(() => (scope ? products.filter(scope) : products), [products, scope]);
  const cats = categories.filter((c) => base.some((p) => p.category === c.id));
  const maxPrice = Math.max(1000, ...base.map((p) => p.price));
  const [q, setQ] = useState(init.q ?? "");
  const [cat, setCat] = useState(init.category ?? "");
  const [best, setBest] = useState(!!init.best);
  const [sort, setSort] = useState(init.sort ?? "popular");
  const [max, setMax] = useState(maxPrice);
  const [showFilters, setShowFilters] = useState(false);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    const r = base.filter((p) =>
      (!t || `${p.name} ${p.fabric} ${p.category}`.toLowerCase().includes(t)) &&
      (!cat || p.category === cat) && (!best || p.bestseller) && p.price <= max);
    const s = [...r];
    if (sort === "low") s.sort((a, b) => a.price - b.price);
    else if (sort === "high") s.sort((a, b) => b.price - a.price);
    else if (sort === "newest") s.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    else s.sort((a, b) => b.popularity - a.popularity);
    return s;
  }, [base, q, cat, best, sort, max]);

  const reset = () => { setQ(""); setCat(""); setBest(false); setMax(maxPrice); setSort("popular"); };

  const filters = (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em]">Category</p>
        <div className="space-y-1">
          {[{ id: "", name: "All" }, ...cats].map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`block w-full rounded-sm px-3 py-2 text-left text-sm transition-colors ${cat === c.id ? "bg-primary text-primary-foreground" : "hover:bg-secondary"}`}>{c.name}</button>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="price" className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em]">Max price: ₹{max.toLocaleString("en-IN")}</label>
        <input id="price" type="range" min={1000} max={maxPrice} step={500} value={max} onChange={(e) => setMax(Number(e.target.value))} className="w-full accent-primary" />
      </div>
      <label className="flex cursor-pointer items-center gap-3 text-sm"><input type="checkbox" checked={best} onChange={(e) => setBest(e.target.checked)} className="h-4 w-4 accent-primary" />Bestsellers only</label>
      <button onClick={reset} className="text-xs font-semibold uppercase tracking-widest text-primary underline underline-offset-4">Clear filters</button>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="mb-8 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" aria-label="Search products" className="field pl-10" />
        </label>
        <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products" className="field sm:w-56">
          {SORTS.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
        </select>
        <button onClick={() => setShowFilters((v) => !v)} className="btn-outline text-primary lg:hidden">Filters</button>
      </div>
      <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
        <aside className={`${showFilters ? "block" : "hidden"} lg:block`}>{filters}</aside>
        <div>
          <p className="mb-6 text-sm text-muted-foreground">{list.length} {list.length === 1 ? "product" : "products"}</p>
          {list.length === 0 ? (
            <div className="rounded-md border border-dashed border-border py-20 text-center">
              <p className="font-serif text-2xl">No products match</p>
              <p className="mt-2 text-sm text-muted-foreground">Try a different search or clear the filters.</p>
              <button onClick={reset} className="btn-primary mt-6">Clear filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          )}
        </div>
      </div>
    </div>
  );
}
