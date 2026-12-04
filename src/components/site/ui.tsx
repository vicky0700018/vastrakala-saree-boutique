import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Img } from "./Img";

export function SectionHead({ eyebrow, title, text, center = true }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? "mx-auto max-w-2xl text-center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl leading-tight text-foreground sm:text-4xl">{title}</h2>
      <div className={`gold-rule mt-5 ${center ? "mx-auto" : ""}`} />
      {text && <p className="mt-5 text-muted-foreground">{text}</p>}
    </div>
  );
}

export function PageHero({ title, eyebrow, text, image }: { title: string; eyebrow: string; text?: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <Img eager src={image} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-primary/90 via-primary/70 to-primary/30" />
      <div className="mx-auto max-w-7xl px-4 py-20 text-primary-foreground sm:py-24 lg:px-8">
        <p className="eyebrow animate-fade-up">{eyebrow}</p>
        <h1 className="mt-3 max-w-2xl text-4xl animate-fade-up sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-xl text-primary-foreground/85 animate-fade-up">{text}</p>}
      </div>
    </section>
  );
}

export function Empty({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-md py-20 text-center">
      <div className="gold-rule mx-auto mb-6" />
      <h2 className="text-2xl">{title}</h2>
      <p className="mt-3 text-muted-foreground">{text}</p>
      <div className="mt-8">{children ?? <Link to="/shop" className="btn-primary">Continue Shopping</Link>}</div>
    </div>
  );
}
