import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useStore } from "@/lib/store";
import { BUSINESS, COLLECTIONS, img } from "@/lib/data";
import { Img } from "@/components/site/Img";
import { ProductCard } from "@/components/site/ProductCard";
import { SectionHead } from "@/components/site/ui";
import { ArrowIcon, InstagramIcon, MailIcon, PhoneIcon, PinIcon, StarIcon } from "@/components/site/Icons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vastrakala Sarees & Ladies Wear | Wedding & Designer Sarees, Kolhapur" },
      { name: "description", content: "Explore wedding sarees, designer sarees, silk sarees, lehengas and ethnic wear at Vastrakala, Laxmi Road, Kolhapur." },
      { property: "og:title", content: "Vastrakala Sarees & Ladies Wear" },
      { property: "og:description", content: "Elegance woven in every thread – sarees and ethnic wear from Kolhapur." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const HOME_CATS = [
  { name: "Wedding Sarees", id: "wedding-sarees", image: img("p2") },
  { name: "Designer Sarees", id: "designer-sarees", image: img("p23") },
  { name: "Silk Sarees", id: "tussar-silk-sarees", image: img("p5") },
  { name: "Traditional Sarees", id: "traditional-sarees", image: img("p9") },
  { name: "Lehengas", id: "lehengas", image: img("p13") },
  { name: "Ladies Wear", id: "ladies-dresses", image: img("p17") },
  { name: "Dress Materials", id: "dress-materials", image: img("p21") },
];
const IG_GRID = ["p1", "p14", "p9", "p24", "p8", "p16"];

function Home() {
  const { products, banners, testimonials, settings, notify } = useStore();
  const banner = banners.find((b) => b.active) ?? banners[0];
  const best = products.filter((p) => p.bestseller).slice(0, 8);
  const fresh = products.filter((p) => p.newArrival).slice(0, 4);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { notify("Please enter a valid email", "err"); return; }
    setSubscribed(true); notify("Thank you for subscribing!");
  };

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[92vh] items-end overflow-hidden lg:items-center">
        <Img eager fetchPriority="high" src={banner?.image ?? img("hero")} alt="Model in a burgundy and gold Banarasi silk saree" className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-foreground/85 via-primary/55 to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-4 pb-20 pt-32 lg:px-8">
          <div className="max-w-xl text-primary-foreground">
            <p className="eyebrow animate-fade-up">Vastrakala · Kolhapur</p>
            <h1 className="mt-5 text-5xl leading-[1.05] animate-fade-up sm:text-6xl lg:text-7xl">{banner?.heading ?? "Elegance Woven in Every Thread"}</h1>
            <p className="mt-6 max-w-md text-lg text-primary-foreground/85 animate-fade-up">{banner?.description}</p>
            <div className="mt-9 flex flex-wrap gap-3 animate-fade-up">
              <Link to="/shop" className="btn-primary bg-gold text-accent-foreground hover:bg-background">{banner?.cta ?? "Explore Collection"} <ArrowIcon size={16} /></Link>
              <Link to="/new-arrivals" className="btn-outline text-primary-foreground">Shop New Arrivals</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="border-b border-border bg-secondary/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground md:grid-cols-4 lg:px-8">
          {["Wedding & Bridal Collections", "New Arrivals & Trending Designs", "Delivery & In-store Shopping", "Cash & Digital Payments"].map((t) => <p key={t} className="py-5">{t}</p>)}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead eyebrow="Shop by Category" title="Curated for Every Occasion" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {HOME_CATS.map((c, i) => (
            <Link key={c.id} to="/shop" search={{ category: c.id }} className={`group relative overflow-hidden rounded-md ${i === 0 ? "md:row-span-2" : ""}`}>
              <Img src={c.image} alt={c.name} className={`w-full object-cover group-hover:scale-105 ${i === 0 ? "aspect-[4/5] md:h-full md:aspect-auto" : "aspect-[4/5]"}`} />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/80 via-foreground/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground sm:p-5">
                <h3 className="text-lg sm:text-xl">{c.name}</h3>
                <span className="mt-1 inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-gold">Explore Collection <ArrowIcon size={12} className="transition-transform group-hover:translate-x-1" /></span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Collections */}
      <section className="bg-primary py-20 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div><p className="eyebrow">Featured Collections</p><h2 className="mt-3 text-3xl sm:text-4xl">Stories Told in Silk &amp; Zari</h2></div>
            <Link to="/shop" className="btn-outline self-start text-gold">View All</Link>
          </div>
          <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 lg:grid lg:grid-cols-5 lg:overflow-visible">
            {COLLECTIONS.map((c) => (
              <Link key={c.title} to="/shop" search={{ category: c.to }} className="group w-64 shrink-0 snap-start lg:w-auto">
                <div className="overflow-hidden rounded-md"><Img src={c.image} alt={c.title} className="aspect-[3/4] w-full object-cover group-hover:scale-105" /></div>
                <h3 className="mt-4 text-xl">{c.title}</h3>
                <p className="mt-1 text-sm text-primary-foreground/70">{c.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead eyebrow="Most Loved" title="Bestselling Pieces" text="Favourites our customers return for, from bridal weaves to everyday ethnic wear." />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">{best.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        <div className="mt-12 text-center"><Link to="/shop" className="btn-outline text-primary">Shop All Products</Link></div>
      </section>

      {/* New arrivals */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 lg:grid-cols-[1fr_2fr] lg:px-8">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead center={false} eyebrow="Just In" title="New Arrivals" text="The latest sarees and ladies wear, freshly added to our shelves in Kolhapur." />
            <Link to="/new-arrivals" className="btn-primary">See All New Arrivals</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10">{fresh.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      {/* Brand intro */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 lg:grid-cols-2 lg:px-8">
        <div className="relative">
          <Img src={img("about")} alt="Inside the Vastrakala saree showroom" className="aspect-[4/3] w-full rounded-md object-cover" />
          <Img src={img("p10")} alt="Traditional handloom saree" className="absolute -bottom-8 -right-2 hidden aspect-[4/5] w-40 rounded-md border-4 border-background object-cover shadow-lift sm:block lg:-right-8" />
        </div>
        <div>
          <SectionHead center={false} eyebrow="Our Story" title="Celebrating the Art of Indian Elegance" />
          <p className="leading-relaxed text-muted-foreground">On Laxmi Road in the heart of Kolhapur, Vastrakala is a destination for women who love the drape of a beautiful saree. Our showroom brings together wedding sarees, designer sarees, tussar and satin silks, traditional weaves and a wide range of ethnic wear – from lehengas to dress materials.</p>
          <p className="mt-4 leading-relaxed text-muted-foreground">Whether you are shopping for a wedding, a festival or everyday grace, our team is here to help you find the piece that feels just right.</p>
          <Link to="/about" className="btn-primary mt-8">Discover Our Story</Link>
        </div>
      </section>

      {/* Instagram */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHead eyebrow={BUSINESS.handle} title="Follow Our Style Journey" text="Discover our latest arrivals, saree inspirations, and festive collections." />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {IG_GRID.map((n) => (
              <a key={n} href={settings.instagram} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-md" aria-label="Open Vastrakala on Instagram">
                <Img src={img(n)} alt="Saree style inspiration" className="aspect-square w-full object-cover group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-primary/60 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100"><InstagramIcon size={28} /></span>
              </a>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted-foreground">Preview images shown for demonstration – visit our profile for the latest posts.</p>
          <div className="mt-8 text-center"><a href={settings.instagram} target="_blank" rel="noreferrer" className="btn-primary"><InstagramIcon size={16} /> Follow Us</a></div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <SectionHead eyebrow="Kind Words" title="What Our Customers Say" text="Sample testimonials shown for this demo." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.filter((t) => t.published).map((t) => (
            <figure key={t.id} className="flex flex-col rounded-md border border-border bg-card p-6 shadow-soft">
              <div className="flex gap-0.5 text-gold">{Array.from({ length: t.rating }, (_, i) => <StarIcon key={i} />)}</div>
              <blockquote className="mt-4 flex-1 font-serif text-lg italic leading-relaxed">“{t.text}”</blockquote>
              <figcaption className="mt-5 text-sm"><span className="font-semibold">{t.name}</span><span className="text-muted-foreground"> · {t.city}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Store info */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="grid overflow-hidden rounded-md border border-border bg-card lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="eyebrow">Visit the Showroom</p>
            <h2 className="mt-3 text-3xl">{settings.businessName}</h2>
            <ul className="mt-8 space-y-5 text-sm">
              <li className="flex gap-4"><PinIcon className="shrink-0 text-gold" />{settings.address}</li>
              <li><a href={`tel:${settings.phone.replace(/\s/g, "")}`} className="flex gap-4 hover:text-primary"><PhoneIcon className="shrink-0 text-gold" />{settings.phone}</a></li>
              <li><a href={`mailto:${settings.email}`} className="flex gap-4 hover:text-primary"><MailIcon className="shrink-0 text-gold" />{settings.email}</a></li>
              <li><a href={settings.instagram} target="_blank" rel="noreferrer" className="flex gap-4 hover:text-primary"><InstagramIcon className="shrink-0 text-gold" />{BUSINESS.handle}</a></li>
            </ul>
            <a href={BUSINESS.maps} target="_blank" rel="noreferrer" className="btn-primary mt-8">Get Directions</a>
          </div>
          <iframe title="Vastrakala location map" src={BUSINESS.mapEmbed} className="min-h-80 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-wine py-16 text-primary-foreground">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="eyebrow">Stay in Touch</p>
          <h2 className="mt-3 text-3xl">New Arrivals, First</h2>
          <p className="mt-3 text-primary-foreground/80">Get updates on new collections and festive edits.</p>
          {subscribed ? (
            <p className="mt-8 font-serif text-xl text-gold">Thank you! You're on the list.</p>
          ) : (
            <form onSubmit={subscribe} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <label htmlFor="nl" className="sr-only">Email address</label>
              <input id="nl" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="field flex-1 text-foreground" />
              <button className="btn-primary bg-gold text-accent-foreground hover:bg-background">Subscribe</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
