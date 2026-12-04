import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { catName, inr } from "@/lib/data";
import { Img } from "@/components/site/Img";
import { ProductCard, productWa } from "@/components/site/ProductCard";
import { Empty } from "@/components/site/ui";

export const Route = createFileRoute("/product/$id")({
  head: () => ({ meta: [{ title: "Product | Vastrakala" }, { name: "description", content: "Product at Vastrakala Sarees & Ladies Wear, Kolhapur." }, { property: "og:title", content: "Product | Vastrakala" }, { property: "og:description", content: "Product at Vastrakala, Kolhapur." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ProductPage,
});
function ProductPage() {
  const { id } = Route.useParams();
  const { products, categories, addToCart, toggleWish } = useStore();
  const p = products.find((x) => x.id === id);
  const [i, setI] = useState(0);
  const [qty, setQty] = useState(1);
  const [v, setV] = useState("");
  if (!p) return <Empty title="Product not found" text="This product may have been removed." />;
  const variant = v || p.variants[0] || "";
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Img eager src={p.images[i] ?? p.images[0]} alt={p.name} className="aspect-[4/5] w-full rounded-md object-cover" />
          <div className="mt-3 flex gap-3">{p.images.map((im, k) => <button key={im} onClick={() => setI(k)} aria-label={`Image ${k + 1}`} className={`w-20 overflow-hidden rounded-sm border-2 ${k === i ? "border-gold" : "border-transparent"}`}><Img src={im} alt="" className="aspect-[4/5] w-full object-cover" /></button>)}</div>
        </div>
        <div>
          <p className="eyebrow">{catName(p.category, categories)}</p>
          <h1 className="mt-3 text-4xl">{p.name}</h1>
          <p className="mt-4 text-2xl font-semibold text-primary">{inr(p.price)}</p>
          <p className="mt-6 leading-relaxed text-muted-foreground">{p.description}</p>
          <p className="mt-4 text-sm">Fabric: {p.fabric}</p>
          <div className="mt-6 flex flex-wrap gap-2">{p.variants.map((x) => <button key={x} onClick={() => setV(x)} className={`rounded-sm border px-3 py-2 text-sm ${variant === x ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{x}</button>)}</div>
          <div className="mt-6 flex items-center gap-3"><button className="btn-outline" onClick={() => setQty(Math.max(1, qty - 1))}>-</button><span aria-label="Quantity">{qty}</span><button className="btn-outline" onClick={() => setQty(qty + 1)}>+</button></div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button disabled={!p.available} className="btn-primary" onClick={() => addToCart(p.id, qty, variant)}>Add to Cart</button>
            <button className="btn-outline text-primary" onClick={() => toggleWish(p.id)}>Wishlist</button>
            <a className="btn-outline text-success" target="_blank" rel="noreferrer" href={productWa(p, ` Option: ${variant}, Qty: ${qty}.`)}>WhatsApp Enquiry</a>
          </div>
          <Link to="/shop" className="mt-6 inline-block text-sm underline">Back to shop</Link>
        </div>
      </div>
      <h2 className="mb-6 mt-20 text-3xl">Related Products</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4).map((x) => <ProductCard key={x.id} p={x} />)}</div>
    </div>
  );
}
