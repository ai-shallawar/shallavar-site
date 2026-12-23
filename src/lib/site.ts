/** Facts used across the site. Change a phone number, address or price here once. */
export const PHONE = "+91 94821 37212";
export const TEL = "tel:+919482137212";
export const WHATSAPP =
  "https://wa.me/919482137212?text=" + encodeURIComponent("Hi Shallavar, I’d like to talk about a website or app.");
export const EMAIL = "hello@shallavar.com";
export const ADDRESS = "#180/1, Somanahalli Gate, Kanakapura Main Road, Bangalore 560082";
export const MAPS =
  "https://maps.google.com/?q=%23180/1+Somanahalli+Gate+Kanakapura+Main+Road+Bangalore";

export const SOCIALS = [
  { name: "LinkedIn", href: "https://www.linkedin.com/company/shallavar/" },
  { name: "Instagram", href: "https://www.instagram.com/shallavar/" },
  { name: "X", href: "https://x.com/shallavar" },
];

export const SERVICES = [
  { name: "Websites", href: "/services/web-development" },
  { name: "Mobile apps", href: "/services/mobile-apps" },
  { name: "UI/UX design", href: "/services/ui-ux-design" },
  { name: "Cloud and deployment", href: "/services/cloud-deployment" },
  { name: "Support", href: "/services/support" },
];

/** Monthly and one-off service plans (design, cloud, support). */
export type Plan = {
  name: string;
  price: string;
  desc?: string;
  features: string[];
  popular?: boolean;
};

export type PackKind = "web" | "app";
export type Pack = {
  name: string;
  level: string;
  price: number;
  /** True when the price is a starting point. */
  from?: boolean;
  best: string;
  points: string[];
};

/** Three packages, the same names for websites and apps. Prices last checked against the Bangalore market in December 2026. */
export const PACKS: Record<PackKind, Pack[]> = {
  web: [
    { name: "First Fold", level: "Basic pack", price: 19999, best: "For a shop, clinic or new business that needs to be found online.", points: ["Up to 5 pages", "WhatsApp, call and enquiry buttons", "Google Maps and basic SEO", "Ready in 2 to 3 weeks"] },
    { name: "Full Fold", level: "Mid pack", price: 39999, best: "For a growing business that wants more enquiries every month.", points: ["Up to 12 pages, with custom design", "Change text and photos yourself", "Full SEO setup and visitor reports", "Ready in 3 to 5 weeks"] },
    { name: "Flight", level: "Pro pack", price: 74999, from: true, best: "For selling online, taking bookings or running your work on the web.", points: ["Online store or custom web app", "Customer login and admin panel", "Online payments", "Ready in 6 to 10 weeks"] },
  ],
  app: [
    { name: "First Fold", level: "Basic pack", price: 79999, best: "For testing an idea with real customers on Android.", points: ["Android app, up to 6 screens", "Customer login", "Published on Google Play", "Ready in 4 to 6 weeks"] },
    { name: "Full Fold", level: "Mid pack", price: 179999, best: "For a business ready to serve every customer’s phone.", points: ["Android and iPhone, up to 15 screens", "Payments and notifications", "Admin panel to run it all", "Ready in 8 to 12 weeks"] },
    { name: "Flight", level: "Pro pack", price: 349999, from: true, best: "For apps with live tracking, several user types or heavy use.", points: ["As many screens as you need", "Live tracking, chat and maps", "Connects to your other software", "Timeline agreed in your plan"] },
  ],
};

/** The full scope, for comparing and for explaining to a client later. */
export const PACK_SCOPE: Record<PackKind, [string, string, string, string][]> = {
  web: [
    ["Pages", "Up to 5", "Up to 12", "As agreed"],
    ["Design", "Ready layout in your colours", "Custom design", "Custom design"],
    ["Works on phone, tablet and computer", "Yes", "Yes", "Yes"],
    ["WhatsApp, call and enquiry form", "Yes", "Yes", "Yes"],
    ["Enquiries saved in a database", "No", "Yes", "Yes"],
    ["Edit content yourself", "No", "Yes", "Yes"],
    ["SEO", "Basic", "Full setup", "Full setup"],
    ["Store, payments and logins", "No", "No", "Yes"],
    ["Rounds of changes", "1", "3", "3 at each stage"],
    ["Free support after launch", "1 month", "3 months", "6 months"],
  ],
  app: [
    ["Phones", "Android", "Android and iPhone", "Android and iPhone"],
    ["Screens", "Up to 6", "Up to 15", "As agreed"],
    ["Customer login", "Yes", "Yes", "Yes, with user types"],
    ["Notifications", "No", "Yes", "Yes"],
    ["Online payments", "No", "Yes", "Yes"],
    ["Admin panel", "No", "Yes", "Advanced"],
    ["Live tracking, chat and maps", "No", "No", "Yes"],
    ["Store publishing", "Google Play", "Google Play and App Store", "Google Play and App Store"],
    ["Rounds of changes", "1", "3", "3 at each stage"],
    ["Free support after launch", "1 month", "3 months", "6 months"],
  ],
};

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
export const packPrice = (p: Pack) => rupees(p.price) + (p.from ? "+" : "");

export const FAQS = [
  { q: "How much does a website cost in Bangalore?", a: "Our websites start from ₹19,999 for up to 5 pages. A larger business website is ₹39,999, and an online store or web app starts from ₹74,999. You get a fixed quote before we begin." },
  { q: "How much does a mobile app cost?", a: "Our apps start from ₹79,999 for a simple Android app. An app for both Android and iPhone is ₹1,79,999, and larger apps start from ₹3,49,999." },
  { q: "How long does a mobile app take to build?", a: "A simple app takes 4 to 6 weeks and a full Android and iPhone app takes 8 to 12 weeks. You get a detailed timeline before we start." },
  { q: "Do you help after the site is live?", a: "Yes. Every package includes 1 to 6 months of free support after launch, and ongoing support plans start from ₹10,000 a month." },
  { q: "Do you work with startups and small businesses?", a: "Yes. Our First Fold package is made for small businesses and new founders who need a professional site without a big budget." },
  { q: "Can you redesign our existing website?", a: "Yes. We can improve the design, make it work well on phones, speed it up, fix its SEO and let you edit your own content." },
  { q: "How do I start a project?", a: `Send us the enquiry form or call ${PHONE}. We talk through what you need for free, then send a clear proposal with a fixed price.` },
];

export const ARTICLES = [
  { slug: "cloud-architecture-patterns", category: "Cloud & Infrastructure", title: "Cloud Architecture Patterns for High-Availability Applications", excerpt: "When your application scales from hundreds to millions of users, architecture matters. Explore patterns from serverless to microservices that keep applications robust under pressure.", date: "2026-04-05", read: "9 min read" },
  { slug: "core-web-vitals-seo", category: "SEO & Performance", title: "Core Web Vitals: The Invisible Architecture of SEO Success", excerpt: "Google's Core Web Vitals have fundamentally changed how we think about web performance. It's about the quality of the visual and interactive experience as well as speed.", date: "2026-03-22", read: "5 min read" },
  { slug: "native-vs-cross-platform", category: "Mobile Development", title: "Native vs. Cross-Platform: Choosing the Right Mobile Strategy", excerpt: "We break down the trade-offs between native iOS and Android development and cross-platform frameworks.", date: "2026-03-08", read: "8 min read" },
  { slug: "editorial-design-digital", category: "Design", title: "Editorial Design: Applying Print Luxury to Digital Experiences", excerpt: "Learn how editorial design principles turn functional interfaces into memorable narratives.", date: "2026-02-20", read: "7 min read" },
  { slug: "why-modern-tech-stacks", category: "Technology", title: "Why Modern Tech Stacks Are the Backbone of Scalable Digital Products", excerpt: "From React to Next.js, the tools we choose shape what's possible. See why modern frameworks allow faster changes, better SEO and strong performance.", date: "2026-02-03", read: "5 min read" },
  { slug: "the-future-of-digital-excellence", category: "Digital Strategy", title: "The Future of Digital Excellence: Why Premium Design Matters in 2026", excerpt: "First impressions happen in milliseconds. Discover why good design and engineering separate market leaders from the noise.", date: "2026-01-15", read: "6 min read" },
];

export const longDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
