import { useStore } from "@/lib/store";
import { waLink } from "@/lib/data";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function FloatingButtons() {
  const { settings } = useStore();
  const items = [
    { href: settings.instagram, label: "Follow on Instagram", icon: <InstagramIcon size={20} />, cls: "bg-wine text-primary-foreground" },
    { href: waLink("Hello Vastrakala! I'd like to enquire about your sarees and ethnic wear.", settings.whatsapp), label: "Chat on WhatsApp", icon: <WhatsAppIcon size={22} />, cls: "bg-success text-primary-foreground" },
    { href: `tel:${settings.phone.replace(/\s/g, "")}`, label: "Call the store", icon: <PhoneIcon size={20} />, cls: "bg-gold text-accent-foreground" },
  ];
  return (
    <div className="fixed bottom-4 right-3 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:right-5">
      {items.map((i) => (
        <a key={i.label} href={i.href} target={i.href.startsWith("tel") ? undefined : "_blank"} rel="noreferrer" aria-label={i.label}
          className={`group relative grid h-11 w-11 place-items-center rounded-full shadow-lift ring-2 ring-background transition-transform duration-300 hover:-translate-y-0.5 hover:scale-105 sm:h-12 sm:w-12 ${i.cls}`}>
          {i.icon}
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded bg-foreground px-2.5 py-1 text-xs text-background opacity-0 transition-opacity group-hover:opacity-100">{i.label}</span>
        </a>
      ))}
    </div>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="pointer-events-none fixed left-1/2 top-24 z-[60] flex -translate-x-1/2 flex-col items-center gap-2" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`animate-fade-up rounded-full px-5 py-2.5 text-sm shadow-lift ${t.tone === "ok" ? "bg-primary text-primary-foreground" : "bg-destructive text-destructive-foreground"}`}>{t.text}</div>
      ))}
    </div>
  );
}
