import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useStore } from "@/lib/store";
import { BagIcon, CloseIcon, HeartIcon, MenuIcon, SearchIcon } from "./Icons";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/sarees", label: "Sarees" },
  { to: "/ethnic-wear", label: "Ethnic Wear" },
  { to: "/new-arrivals", label: "New Arrivals" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function Wordmark({ light }: { light?: boolean }) {
  return (
    <Link to="/" className="flex flex-col leading-none" aria-label="Vastrakala home">
      <span className={`font-serif text-2xl tracking-[0.18em] ${light ? "text-primary-foreground" : "text-primary"}`}>VASTRAKALA</span>
      <span className="mt-1 text-[0.55rem] tracking-[0.42em] text-gold">SAREES · LADIES WEAR</span>
    </Link>
  );
}

export function Header() {
  const { cart, wishlist, settings, hydrated } = useStore();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [q, setQ] = useState("");
  const overHero = path === "/" && !scrolled;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => { setOpen(false); setSearching(false); }, [path]);

  const count = hydrated ? cart.reduce((s, l) => s + l.qty, 0) : 0;
  const wcount = hydrated ? wishlist.length : 0;
  const submit = (e: FormEvent) => { e.preventDefault(); navigate({ to: "/shop", search: { q: q.trim() } }); };

  const iconBtn = `relative grid h-10 w-10 place-items-center rounded-full transition-colors ${overHero ? "text-primary-foreground hover:bg-primary-foreground/15" : "text-foreground hover:bg-secondary"}`;
  const Badge = ({ n }: { n: number }) => n > 0 ? <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-accent-foreground">{n}</span> : null;

  return (
    <>
      <div className="bg-primary px-4 py-2 text-center text-[0.72rem] tracking-[0.15em] text-primary-foreground">{settings.announcement}</div>
      <header className={`sticky top-0 z-40 transition-all duration-300 ${overHero ? "bg-transparent" : "border-b border-border bg-background/95 shadow-soft backdrop-blur"}`} style={overHero ? { marginBottom: "-80px" } : undefined}>
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 lg:px-8">
          <div className="flex items-center gap-2">
            <button className={`${iconBtn} lg:hidden`} aria-label="Open menu" onClick={() => setOpen(true)}><MenuIcon /></button>
            <Wordmark light={overHero} />
          </div>
          <nav className="hidden justify-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }}
                className={`group relative py-2 text-[0.8rem] font-medium uppercase tracking-[0.14em] ${overHero ? "text-primary-foreground" : "text-foreground"}`}
                activeProps={{ className: "!text-gold" }}>
                {n.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>
          <div className="flex items-center justify-end gap-1">
            <button className={iconBtn} aria-label="Search" onClick={() => setSearching((v) => !v)}><SearchIcon /></button>
            <Link to="/wishlist" className={iconBtn} aria-label="Wishlist"><HeartIcon /><Badge n={wcount} /></Link>
            <Link to="/cart" className={iconBtn} aria-label="Shopping bag"><BagIcon /><Badge n={count} /></Link>
          </div>
        </div>
        {searching && (
          <form onSubmit={submit} className="border-t border-border bg-background px-4 py-4 animate-page">
            <div className="mx-auto flex max-w-2xl items-center gap-3 border-b border-primary pb-2">
              <SearchIcon className="text-primary" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sarees, lehengas, dress materials…" aria-label="Search products" className="flex-1 bg-transparent text-base outline-hidden" />
              <button className="text-xs font-semibold uppercase tracking-widest text-primary">Search</button>
            </div>
          </form>
        )}
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-foreground/40" aria-label="Close menu" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[82%] max-w-sm flex-col bg-background p-6 shadow-lift animate-page">
            <div className="mb-8 flex items-center justify-between"><Wordmark /><button aria-label="Close menu" onClick={() => setOpen(false)}><CloseIcon /></button></div>
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="border-b border-border py-4 font-serif text-xl" activeProps={{ className: "text-primary" }}>{n.label}</Link>
            ))}
            <div className="mt-auto flex gap-4 pt-6 text-sm"><Link to="/wishlist">Wishlist ({wcount})</Link><Link to="/cart">Bag ({count})</Link></div>
          </aside>
        </div>
      )}
    </>
  );
}
