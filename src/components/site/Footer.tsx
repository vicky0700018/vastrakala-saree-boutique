import { Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";
import { waLink } from "@/lib/data";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";

export function Footer() {
  const { settings, categories } = useStore();
  const h = "mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gold";
  const a = "block py-1.5 text-sm text-primary-foreground/75 transition-colors hover:text-gold";
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <p className="font-serif text-2xl tracking-[0.18em]">VASTRAKALA</p>
          <p className="mt-1 text-[0.6rem] tracking-[0.4em] text-gold">SAREES · LADIES WEAR</p>
          <p className="mt-5 text-sm leading-relaxed text-primary-foreground/75">{settings.footer}</p>
          <div className="mt-6 flex gap-3">
            <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 hover:border-gold hover:text-gold"><InstagramIcon size={18} /></a>
            <a href={waLink("Hello Vastrakala, I'd like to know more about your collection.", settings.whatsapp)} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/25 hover:border-gold hover:text-gold"><WhatsAppIcon size={18} /></a>
          </div>
        </div>
        <div>
          <p className={h}>Quick Links</p>
          <Link to="/shop" className={a}>Shop All</Link>
          <Link to="/new-arrivals" className={a}>New Arrivals</Link>
          <Link to="/about" className={a}>About Us</Link>
          <Link to="/contact" className={a}>Contact</Link>
          <Link to="/wishlist" className={a}>Wishlist</Link>
          <Link to="/contact" hash="privacy" className={a}>Privacy Policy</Link>
          <Link to="/contact" hash="terms" className={a}>Terms &amp; Conditions</Link>
          <Link to="/admin/login" className={a}>Admin Login</Link>
        </div>
        <div>
          <p className={h}>Shop Categories</p>
          {categories.slice(0, 8).map((c) => <Link key={c.id} to="/shop" search={{ category: c.id }} className={a}>{c.name}</Link>)}
        </div>
        <div>
          <p className={h}>Visit Us</p>
          <p className="flex gap-3 py-1.5 text-sm text-primary-foreground/75"><PinIcon size={18} className="mt-0.5 shrink-0 text-gold" />{settings.address}</p>
          <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className={`${a} flex gap-3`}><PhoneIcon size={18} className="shrink-0 text-gold" />{settings.phone}</a>
          <a href={`mailto:${settings.email}`} className={`${a} flex gap-3`}><MailIcon size={18} className="shrink-0 text-gold" />{settings.email}</a>
          <a href={settings.instagram} target="_blank" rel="noreferrer" className={`${a} flex gap-3`}><InstagramIcon size={18} className="shrink-0 text-gold" />Instagram</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/60 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} {settings.businessName}. Demo website.</p>
          <p>Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}
