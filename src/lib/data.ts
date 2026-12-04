// Demo mock data for the Vastrakala client presentation. Nothing here is a real record.
export const BUSINESS = {
  name: "VASTRAKALA SAREES LADIES WEAR",
  short: "Vastrakala",
  address: "1935, Laxmi Rd, C Ward, Maharana Pratap Chowk, Kolhapur, Maharashtra 416002, India",
  phone: "+91 91305 00855",
  phoneRaw: "+919130500855",
  whatsapp: "919130500855",
  email: "vastrakaala@gmail.com",
  instagram: "https://www.instagram.com/vastrakala_sarees_ladies_wear/?hl=en",
  handle: "@vastrakala_sarees_ladies_wear",
  maps: "https://www.google.com/maps/search/?api=1&query=Vastrakala+Sarees+Ladies+Wear+Laxmi+Rd+Kolhapur",
  mapEmbed: "https://www.google.com/maps?q=Laxmi+Rd,+Maharana+Pratap+Chowk,+Kolhapur+416002&output=embed",
};

export const ADMIN_EMAIL = "admin@vastrakala.demo";
export const ADMIN_PASSWORD = "Vastrakala@123";

export const img = (n: string) => `/images/${n}.jpg`;
export const FALLBACK_IMG = "/images/hero.jpg";

export type Category = { id: string; name: string; group: "sarees" | "ethnic"; image: string; description: string };
export type Product = {
  id: string; name: string; category: string; price: number; mrp?: number; images: string[];
  description: string; fabric: string; variants: string[]; bestseller: boolean; newArrival: boolean;
  available: boolean; popularity: number; createdAt: string;
};

export const CATEGORIES: Category[] = [
  { id: "wedding-sarees", name: "Wedding Sarees", group: "sarees", image: img("p1"), description: "Rich bridal sarees for the most precious day." },
  { id: "designer-sarees", name: "Designer Sarees", group: "sarees", image: img("p3"), description: "Contemporary designs with graceful detailing." },
  { id: "tussar-silk-sarees", name: "Tussar Silk Sarees", group: "sarees", image: img("p5"), description: "Natural textured silk with earthy charm." },
  { id: "satin-silk-sarees", name: "Pure Satin Silk Sarees", group: "sarees", image: img("p7"), description: "Fluid satin silk with a soft lustre." },
  { id: "traditional-sarees", name: "Traditional Sarees", group: "sarees", image: img("p9"), description: "Timeless weaves rooted in Maharashtrian heritage." },
  { id: "festive-sarees", name: "Festive Sarees", group: "sarees", image: img("p11"), description: "Celebration-ready colours and motifs." },
  { id: "lehengas", name: "Lehengas", group: "ethnic", image: img("p13"), description: "Embroidered lehengas for weddings and functions." },
  { id: "ladies-dresses", name: "Ladies Dresses", group: "ethnic", image: img("p16"), description: "Anarkalis, kurta sets and ethnic dresses." },
  { id: "readymade-garments", name: "Readymade Garments", group: "ethnic", image: img("p19"), description: "Ready-to-wear kurtis and suits." },
  { id: "dress-materials", name: "Dress Materials", group: "ethnic", image: img("p21"), description: "Unstitched sets to tailor your way." },
];

type Seed = [string, string, number, string, string, boolean, boolean];
const SEEDS: Seed[] = [
  ["Royal Banarasi Bridal Saree", "wedding-sarees", 18500, "p1", "Banarasi silk", true, false],
  ["Temple Border Wedding Silk Saree", "wedding-sarees", 15900, "p2", "Silk", true, true],
  ["Blush Sequin Designer Saree", "designer-sarees", 7450, "p3", "Georgette", false, true],
  ["Emerald Embellished Designer Saree", "designer-sarees", 8200, "p4", "Georgette", true, false],
  ["Noir & Gold Party Wear Saree", "designer-sarees", 9650, "p23", "Chiffon blend", false, true],
  ["Elegant Tussar Silk Saree", "tussar-silk-sarees", 6800, "p5", "Tussar silk", true, false],
  ["Mustard Tussar Silk Saree", "tussar-silk-sarees", 6250, "p6", "Tussar silk", false, true],
  ["Royal Blue Satin Silk Saree", "satin-silk-sarees", 4950, "p7", "Pure satin silk", false, false],
  ["Premium Wine Satin Silk Saree", "satin-silk-sarees", 5400, "p8", "Pure satin silk", true, true],
  ["Traditional Maharashtrian Paithani Saree", "traditional-sarees", 12800, "p9", "Silk", true, false],
  ["Ivory Handloom Cotton Saree", "traditional-sarees", 2650, "p10", "Cotton", false, false],
  ["Bandhani Festive Silk Saree", "festive-sarees", 5850, "p11", "Silk", false, true],
  ["Teal Zari Festive Saree", "festive-sarees", 6400, "p12", "Art silk", true, false],
  ["Lavender Organza Festive Saree", "festive-sarees", 5200, "p24", "Organza", false, true],
  ["Red Bridal Embroidered Lehenga", "lehengas", 28500, "p13", "Raw silk", true, false],
  ["Floral Embroidered Lehenga", "lehengas", 14200, "p14", "Net", false, true],
  ["Navy Mirror Work Lehenga", "lehengas", 11900, "p15", "Georgette", false, false],
  ["Burgundy Velvet Bridal Lehenga", "lehengas", 32000, "p25", "Velvet", true, true],
  ["Ivory Anarkali Ethnic Dress", "ladies-dresses", 4850, "p16", "Georgette", true, false],
  ["Designer Ethnic Kurta Set", "ladies-dresses", 3650, "p17", "Rayon", false, true],
  ["Sage Palazzo Kurta Set", "ladies-dresses", 2950, "p18", "Cotton", false, false],
  ["Indigo Block Print Kurti", "readymade-garments", 1450, "p19", "Cotton", true, false],
  ["Maroon Festive Salwar Suit", "readymade-garments", 3250, "p20", "Silk blend", false, true],
  ["Premium Chanderi Dress Material", "dress-materials", 2450, "p21", "Chanderi", true, false],
  ["Floral Cotton Dress Material", "dress-materials", 1350, "p22", "Cotton", false, true],
];

const DESCR: Record<string, string> = {
  "wedding-sarees": "A rich bridal drape with an intricate woven border and pallu, made for wedding rituals and receptions.",
  "designer-sarees": "A contemporary designer saree with graceful embellishment, ideal for parties and evening occasions.",
  "tussar-silk-sarees": "A tussar silk saree with its natural texture and soft sheen, easy to drape and elegant all day.",
  "satin-silk-sarees": "A fluid satin silk saree with a soft lustre that falls beautifully for functions and gatherings.",
  "traditional-sarees": "A traditional saree inspired by Maharashtrian heritage, perfect for pujas, festivals and family occasions.",
  "festive-sarees": "A celebration-ready saree in vibrant colours and motifs for festivals and get-togethers.",
  lehengas: "An embroidered lehenga set with blouse and dupatta for weddings, sangeet and festive functions.",
  "ladies-dresses": "A graceful ethnic outfit that pairs comfort with festive charm.",
  "readymade-garments": "A ready-to-wear ethnic piece for everyday and festive dressing.",
  "dress-materials": "An unstitched dress material set with top, bottom and dupatta fabric to tailor your way.",
};

const VARIANTS: Record<string, string[]> = {
  lehengas: ["S", "M", "L", "XL"],
  "ladies-dresses": ["S", "M", "L", "XL", "XXL"],
  "readymade-garments": ["S", "M", "L", "XL", "XXL"],
};

export const PRODUCTS: Product[] = SEEDS.map(([name, category, price, im, fabric, best, fresh], i) => {
  const siblings = SEEDS.filter((s) => s[1] === category && s[3] !== im).map((s) => img(s[3]));
  return {
    id: `vk-${String(i + 1).padStart(3, "0")}`,
    name, category, price, images: [img(im), ...siblings].slice(0, 3),
    description: DESCR[category] ?? "", fabric,
    variants: VARIANTS[category] ?? ["Saree with unstitched blouse piece"],
    bestseller: best, newArrival: fresh, available: i !== 10,
    popularity: 100 - ((i * 37) % 90),
    createdAt: `2026-${String(6 + (i % 6)).padStart(2, "0")}-${String(1 + ((i * 7) % 27)).padStart(2, "0")}`,
  };
});

export const COLLECTIONS = [
  { title: "Bridal Collection", text: "Banarasi weaves and embroidered lehengas for the bride.", image: img("p25"), to: "wedding-sarees" },
  { title: "Royal Silk Collection", text: "Tussar and satin silks with timeless lustre.", image: img("p6"), to: "tussar-silk-sarees" },
  { title: "Festive Collection", text: "Colour and celebration for every occasion.", image: img("p12"), to: "festive-sarees" },
  { title: "Designer Collection", text: "Contemporary drapes with graceful detailing.", image: img("p4"), to: "designer-sarees" },
  { title: "Everyday Elegance", text: "Kurtas, suits and sarees for daily grace.", image: img("p18"), to: "ladies-dresses" },
];

export type LeadStatus = "New" | "Contacted" | "Interested" | "Follow-up Required" | "Negotiation" | "Converted" | "Lost";
export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Interested", "Follow-up Required", "Negotiation", "Converted", "Lost"];
export const LEAD_SOURCES = ["Instagram DM", "Instagram Story", "Instagram Post", "Instagram Reel", "Website", "WhatsApp", "Walk-in"];
export const STAFF = ["Priya", "Sneha", "Kavita", "Anjali"];
export type Note = { date: string; text: string };
export type Lead = {
  id: string; name: string; instagram: string; phone: string; date: string; product: string; category: string;
  budget: number; source: string; status: LeadStatus; staff: string; message: string; followUp: string; notes: Note[];
};

const L = (n: number, name: string, ig: string, phone: string, date: string, product: string, category: string, budget: number, source: string, status: LeadStatus, staff: string, message: string, followUp: string, note: string): Lead => ({
  id: `IGL-${1000 + n}`, name, instagram: ig, phone, date, product, category, budget, source, status, staff, message, followUp,
  notes: [{ date, text: note }],
});
export const LEADS: Lead[] = [
  L(1, "Snehal Patil", "snehal.patil", "9822011234", "2026-11-28", "Royal Banarasi Bridal Saree", "Wedding Sarees", 20000, "Instagram DM", "New", "Priya", "Is the red bridal Banarasi available? Wedding in January.", "2026-12-06", "Asked about availability and blouse options."),
  L(2, "Pooja Jadhav", "pooja_j", "9860512345", "2026-11-26", "Floral Embroidered Lehenga", "Lehengas", 15000, "Instagram Reel", "Contacted", "Sneha", "Saw the mint lehenga reel, need size M.", "2026-12-05", "Shared size chart on WhatsApp."),
  L(3, "Aarti Kulkarni", "aarti.k_", "9763013456", "2026-11-25", "Traditional Maharashtrian Paithani Saree", "Traditional Sarees", 13000, "Instagram Post", "Interested", "Kavita", "Want paithani for my sister's engagement.", "2026-12-04", "Sent 3 colour options."),
  L(4, "Rutuja Shinde", "rutuja.shinde", "9850714567", "2026-11-22", "Premium Wine Satin Silk Saree", "Pure Satin Silk Sarees", 6000, "Instagram Story", "Follow-up Required", "Priya", "Price of wine satin saree?", "2026-12-04", "Interested, call back after salary date."),
  L(5, "Manasi Deshpande", "manasi_d", "9922315678", "2026-11-20", "Burgundy Velvet Bridal Lehenga", "Lehengas", 30000, "Instagram DM", "Negotiation", "Anjali", "Bridal lehenga for reception, can we visit?", "2026-12-07", "Visiting store with mother on Saturday."),
  L(6, "Shraddha More", "shraddha.more", "9890116789", "2026-11-18", "Elegant Tussar Silk Saree", "Tussar Silk Sarees", 7000, "Website", "Converted", "Sneha", "Ordering tussar saree for office function.", "", "Purchased in store."),
  L(7, "Neha Pawar", "nehapawar", "9765417890", "2026-11-15", "Designer Ethnic Kurta Set", "Ladies Dresses", 4000, "WhatsApp", "Lost", "Kavita", "Looking for kurta set in yellow.", "", "Colour not available."),
  L(8, "Komal Chavan", "komal.chavan", "9822718901", "2026-11-14", "Temple Border Wedding Silk Saree", "Wedding Sarees", 16000, "Instagram Post", "Converted", "Priya", "Need maroon silk for wedding.", "", "Paid by UPI, picked up."),
  L(9, "Prajakta Gaikwad", "prajakta.g", "9881019012", "2026-11-12", "Bandhani Festive Silk Saree", "Festive Sarees", 6000, "Instagram Reel", "Interested", "Anjali", "Bandhani saree in reel, any other colours?", "2026-12-08", "Shared photos of 2 alternates."),
  L(10, "Vaishali Mane", "vaishali_mane", "9970320123", "2026-11-10", "Red Bridal Embroidered Lehenga", "Lehengas", 28000, "Walk-in", "Contacted", "Sneha", "Visited store, liked red lehenga.", "2026-12-05", "Will confirm after family discussion."),
  L(11, "Ashwini Salunkhe", "ashwini.s", "9604121234", "2026-12-01", "Premium Chanderi Dress Material", "Dress Materials", 2500, "Instagram Story", "New", "Kavita", "Chanderi dress material price?", "2026-12-05", "New enquiry from story."),
  L(12, "Tejaswini Kadam", "teju.kadam", "9822522345", "2026-12-02", "Emerald Embellished Designer Saree", "Designer Sarees", 8500, "Instagram DM", "Follow-up Required", "Priya", "Emerald saree for reception party.", "2026-12-04", "Waiting for decision."),
];

export const ORDER_STATUSES = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled"];
export type OrderItem = { id: string; name: string; price: number; qty: number; variant?: string };
export type Order = {
  id: string; date: string; name: string; phone: string; email: string; address: string; city: string; state: string;
  pin: string; items: OrderItem[]; total: number; status: string;
};
const O = (n: number, date: string, name: string, phone: string, city: string, items: [number, number][], status: string): Order => {
  const its = items.map(([pi, qty]) => { const p = PRODUCTS[pi]!; return { id: p.id, name: p.name, price: p.price, qty }; });
  return {
    id: `VK-ORD-${2400 + n}`, date, name, phone, email: `${name.split(" ")[0]!.toLowerCase()}@example.com`,
    address: "Demo address", city, state: "Maharashtra", pin: "416002", items: its,
    total: its.reduce((s, i) => s + i.price * i.qty, 0), status,
  };
};
export const ORDERS: Order[] = [
  O(1, "2026-11-30", "Shraddha More", "9890116789", "Kolhapur", [[5, 1]], "Delivered"),
  O(2, "2026-11-29", "Komal Chavan", "9822718901", "Kolhapur", [[1, 1]], "Delivered"),
  O(3, "2026-11-27", "Meera Joshi", "9823411111", "Sangli", [[8, 1], [21, 2]], "Shipped"),
  O(4, "2026-11-25", "Rohini Bhosale", "9850222222", "Satara", [[14, 1]], "Processing"),
  O(5, "2026-11-23", "Swati Kale", "9765333333", "Kolhapur", [[18, 1]], "Confirmed"),
  O(6, "2026-11-20", "Deepa Naik", "9922444444", "Ichalkaranji", [[11, 1], [23, 1]], "Delivered"),
  O(7, "2026-11-18", "Anita Sawant", "9881555555", "Kolhapur", [[9, 1]], "Pending"),
  O(8, "2026-11-15", "Sunita Patankar", "9970666666", "Pune", [[3, 1]], "Cancelled"),
];

export type Customer = { id: string; name: string; phone: string; email: string; address: string; status: string };
export const CUSTOMERS: Customer[] = ORDERS.map((o, i) => ({
  id: `CUS-${300 + i}`, name: o.name, phone: o.phone, email: o.email, address: `${o.city}, Maharashtra`, status: i === 7 ? "Inactive" : "Active",
}));

export type Enquiry = { id: string; name: string; phone: string; email: string; product: string; message: string; date: string; status: string };
export const ENQUIRY_STATUSES = ["New", "In Progress", "Resolved", "Closed"];
export const ENQUIRIES: Enquiry[] = [
  { id: "ENQ-501", name: "Kalyani Patil", phone: "9822100001", email: "kalyani@example.com", product: "Wedding Sarees", message: "Do you have bridal sarees in green?", date: "2026-12-01", status: "New" },
  { id: "ENQ-502", name: "Minal Ghorpade", phone: "9822100002", email: "minal@example.com", product: "Lehengas", message: "Can I book a time to try lehengas?", date: "2026-11-29", status: "In Progress" },
  { id: "ENQ-503", name: "Rupali Desai", phone: "9822100003", email: "rupali@example.com", product: "Dress Materials", message: "Need 5 dress materials for family function.", date: "2026-11-27", status: "Resolved" },
  { id: "ENQ-504", name: "Savita Nikam", phone: "9822100004", email: "savita@example.com", product: "Paithani", message: "Is delivery available to Sangli?", date: "2026-11-24", status: "New" },
  { id: "ENQ-505", name: "Gauri Kamble", phone: "9822100005", email: "gauri@example.com", product: "Festive Sarees", message: "Looking for Diwali sarees under 6000.", date: "2026-11-20", status: "Closed" },
];

export type Testimonial = { id: string; name: string; city: string; text: string; rating: number; published: boolean };
export const TESTIMONIALS: Testimonial[] = [
  { id: "T1", name: "Snehal P.", city: "Kolhapur", text: "Found my wedding saree here after visiting many shops. The staff showed so many options patiently.", rating: 5, published: true },
  { id: "T2", name: "Aarti K.", city: "Sangli", text: "Beautiful paithani collection and very helpful guidance on draping and blouse styles.", rating: 5, published: true },
  { id: "T3", name: "Meera J.", city: "Kolhapur", text: "Lovely festive sarees in every price range. My whole family shops here now.", rating: 4, published: true },
  { id: "T4", name: "Rohini B.", city: "Satara", text: "The lehenga I bought for my sister's sangeet got so many compliments!", rating: 5, published: true },
];

export type IgPost = { id: string; image: string; title: string; reference: string; campaign: string; enquiries: number; notes: string };
export const IG_POSTS: IgPost[] = [
  { id: "IG1", image: img("p1"), title: "Bridal Banarasi Showcase", reference: "Wedding Sarees", campaign: "Wedding season reel", enquiries: 24, notes: "Most DMs ask for red and maroon." },
  { id: "IG2", image: img("p14"), title: "Mint Lehenga Reel", reference: "Lehengas", campaign: "Sangeet looks", enquiries: 18, notes: "Size queries common, share size chart." },
  { id: "IG3", image: img("p9"), title: "Paithani Heritage Post", reference: "Traditional Sarees", campaign: "Maharashtrian heritage", enquiries: 15, notes: "Engagement and puja buyers." },
  { id: "IG4", image: img("p11"), title: "Bandhani Festive Story", reference: "Festive Sarees", campaign: "Festive story series", enquiries: 11, notes: "Ask for more colour options." },
  { id: "IG5", image: img("p8"), title: "Satin Silk Drape", reference: "Pure Satin Silk Sarees", campaign: "New arrivals", enquiries: 9, notes: "Price enquiries via story replies." },
  { id: "IG6", image: img("p16"), title: "Anarkali Edit", reference: "Ladies Dresses", campaign: "Everyday elegance", enquiries: 7, notes: "Younger audience, prefers WhatsApp." },
];

export type Banner = { id: string; image: string; heading: string; description: string; cta: string; active: boolean };
export const BANNERS: Banner[] = [
  { id: "B1", image: img("hero"), heading: "Elegance Woven in Every Thread", description: "Discover the beauty of timeless sarees and exquisite ethnic wear at Vastrakala.", cta: "Explore Collection", active: true },
  { id: "B2", image: img("p25"), heading: "The Bridal Edit", description: "Wedding sarees and lehengas for your special day.", cta: "Shop Bridal", active: false },
];

export type Coupon = { id: string; code: string; type: string; value: number; expiry: string; active: boolean };
export const COUPONS: Coupon[] = [
  { id: "C1", code: "DEMO-FESTIVE", type: "Percentage", value: 10, expiry: "2026-12-31", active: true },
  { id: "C2", code: "DEMO-BRIDAL", type: "Flat", value: 1000, expiry: "2027-02-28", active: true },
  { id: "C3", code: "DEMO-WELCOME", type: "Percentage", value: 5, expiry: "2026-10-31", active: false },
];

export type Settings = {
  businessName: string; phone: string; email: string; address: string; instagram: string; whatsapp: string; footer: string; facebook: string;
  announcement: string;
};
export const SETTINGS: Settings = {
  businessName: BUSINESS.name, phone: BUSINESS.phone, email: BUSINESS.email, address: BUSINESS.address,
  instagram: BUSINESS.instagram, whatsapp: BUSINESS.whatsapp,
  footer: "Wedding sarees, designer sarees, traditional collections and ethnic wear in the heart of Kolhapur.",
  facebook: "", announcement: "Discover Timeless Elegance – Explore Our Latest Saree Collection",
};

export const inr = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export const waLink = (msg: string, num = BUSINESS.whatsapp) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
export const catName = (id: string, cats: Category[] = CATEGORIES) => cats.find((c) => c.id === id)?.name ?? id;
