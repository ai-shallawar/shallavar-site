import { OFFER_PERCENT } from "./holiday-offer";

/** Facts used across the site. Change a phone number, address or price here once. */
export const PHONE = "+91 94821 37212";
export const TEL = "tel:+919482137212";
export const WHATSAPP =
  "https://wa.me/919482137212?text=" + encodeURIComponent("Hi Shallavar, I’d like to talk about a website or app.");
export const EMAIL = "hello@shallavar.com";
export const AREA = "Bangalore, working online across India";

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
  { name: "Shallavar CRM", href: "/crm" },
];

/** Monthly and one-off service plans (design, cloud, support). */
export type Plan = {
  name: string;
  price: string;
  desc?: string;
  features: string[];
  popular?: boolean;
};

/** The small design-only plan. Its price comes off the bill if the client then builds the website with us. */
export const DESIGN_FIRST: Plan = {
  name: "Design First",
  price: "₹9,999",
  desc: "See your website before you pay to build it",
  features: ["UX design for up to 30 components", "Phone and computer layouts", "1 round of changes", "₹9,999 off if we build your website"],
};

export type PackKind = "web" | "app";
export type Pack = {
  name: string;
  level: string;
  price: number;
  /** True when the Holiday offer applies to this package. */
  offer?: boolean;
  /** True when the price is a starting point. */
  from?: boolean;
  /** Marks the package we suggest to most businesses. */
  recommended?: boolean;
  best: string;
  points: string[];
};

/** Three packages, the same names for websites and apps. Prices last checked against the Bangalore market in December 2026. */
export const PACKS: Record<PackKind, Pack[]> = {
  web: [
    { name: "First Fold", level: "Basic pack", price: 19999, best: "For a shop, clinic or new business that needs to be found online.", points: ["Up to 30 components", "UI and UX design shown before we build", "Works on phone, iPad and desktop", "Domain and hosting setup", "Google Business setup and basic SEO", "WhatsApp, call and enquiry buttons", "15 days of free maintenance", "Ready in 2 to 3 weeks"] },
    { name: "Full Fold", level: "Mid pack", price: 44999, offer: true, recommended: true, best: "For a growing business that wants more enquiries every month.", points: ["Everything in First Fold", "Up to 75 components, with custom design", "Content writing, images and a new logo", "Business email, up to 3 addresses", "Chatbot that answers questions", "Change text and photos yourself", "Full SEO setup and visitor reports", "1 month of free maintenance", "2 weeks of Shallavar CRM free", "Ready in 3 to 5 weeks"] },
    { name: "Flight", level: "Pro pack", price: 74999, offer: true, from: true, best: "For selling online, taking bookings or running your work on the web.", points: ["Everything in Full Fold", "Online store or custom web app", "Customer login, admin panel and payments", "Chatbot that answers and collects enquiries", "Short video and dedicated hosting setup", "Complete design files and code handed over", "3 months of free maintenance", "2 months of Shallavar CRM free", "Ready in 6 to 10 weeks"] },
  ],
  app: [
    { name: "First Fold", level: "Basic pack", price: 79999, best: "For testing an idea with real customers on Android.", points: ["Android app, up to 6 screens", "UI and UX design shown before we build", "Customer login", "Hosting setup", "Published on Google Play", "15 days of free maintenance", "Ready in 4 to 6 weeks"] },
    { name: "Full Fold", level: "Mid pack", price: 199999, offer: true, recommended: true, best: "For a business ready to serve every customer’s phone.", points: ["Everything in First Fold", "Android and iPhone, up to 15 screens", "Content writing, images and a new logo", "Business email, up to 3 addresses", "Payments and notifications", "Admin panel to run it all", "1 month of free maintenance", "2 weeks of Shallavar CRM free", "Ready in 8 to 12 weeks"] },
    { name: "Flight", level: "Pro pack", price: 388888, offer: true, from: true, best: "For apps with live tracking, several user types or heavy use.", points: ["Everything in Full Fold", "As many screens as you need, on iPad too", "Live tracking, chat and maps", "Connects to your other software", "Complete design files and code handed over", "3 months of free maintenance", "2 months of Shallavar CRM free", "Timeline agreed in your plan"] },
  ],
};

type ScopeRow = [what: string, first: string, full: string, flight: string];
export type ScopeGroup = { title: string; rows: ScopeRow[] };

/** The full scope in groups, for comparing and for explaining to a client later. */
export const PACK_SCOPE: Record<PackKind, ScopeGroup[]> = {
  web: [
    {
      title: "Design",
      rows: [
        ["Components", "Up to 30", "Up to 75", "As agreed"],
        ["UX design shown before we build", "Yes", "Yes", "Yes"],
        ["UI design", "Ready layout in your colours", "Custom design", "Custom design"],
        ["Phone, iPad and desktop", "Yes", "Yes", "Yes"],
        ["Logo", "We add your logo", "New logo, 2 ideas", "New logo, 4 ideas"],
        ["Rounds of changes", "1", "3", "3 at each stage"],
      ],
    },
    {
      title: "Content, images and videos",
      rows: [
        ["Content writing", "We tidy up your text", "Written for you", "Written for you"],
        ["Images", "Your photos", "Your photos and stock photos", "Stock photos and custom graphics"],
        ["Videos", "No", "We add your videos", "1 short video made for you"],
      ],
    },
    {
      title: "Features",
      rows: [
        ["WhatsApp, call and enquiry form", "Yes", "Yes", "Yes"],
        ["Website chatbot", "Can be added", "Answers questions", "Answers and collects enquiries"],
        ["Enquiries saved in a database", "No", "Yes", "Yes"],
        ["Edit content yourself", "No", "Yes", "Yes"],
        ["Store, payments and logins", "No", "No", "Yes"],
        ["Customisation", "Colours, text and photos", "Design and layout", "Design, layout and features"],
      ],
    },
    {
      title: "Google and SEO",
      rows: [
        ["SEO", "Basic", "Full setup", "Full setup"],
        ["Google Business Profile setup", "Yes", "Yes", "Yes"],
        ["Google Maps on your site", "Yes", "Yes", "Yes"],
        ["Visitor reports", "No", "Yes", "Yes"],
      ],
    },
    {
      title: "Domain, hosting and email",
      rows: [
        ["Domain name bought and connected", "Yes", "Yes", "Yes"],
        ["Hosting setup", "Shared", "Shared", "Dedicated"],
        ["Secure site (SSL)", "Yes", "Yes", "Yes"],
        ["Business email setup", "No", "Up to 3 addresses", "Up to 10 addresses"],
      ],
    },
    {
      title: "Technology, support and handover",
      rows: [
        ["Built with", "Next.js and React", "Next.js, React and a database", "Next.js, React, Node.js and a database"],
        ["Free maintenance after launch", "15 days", "1 month", "3 months"],
        ["Shallavar CRM for up to 3 people", "Can be added", "2 weeks free", "2 months free"],
        ["Handover", "Code on request", "Code on request", "Complete design files and code"],
      ],
    },
  ],
  app: [
    {
      title: "Design",
      rows: [
        ["Screens", "Up to 6", "Up to 15", "As agreed"],
        ["UX design shown before we build", "Yes", "Yes", "Yes"],
        ["UI design", "Ready layout in your colours", "Custom design", "Custom design"],
        ["Phones", "Android", "Android and iPhone", "Android and iPhone"],
        ["iPad and tablet layout", "No", "No", "Yes"],
        ["Logo and app icon", "App icon from your logo", "New logo and icon, 2 ideas", "New logo and icon, 4 ideas"],
        ["Rounds of changes", "1", "3", "3 at each stage"],
      ],
    },
    {
      title: "Content, images and videos",
      rows: [
        ["Content writing", "We tidy up your text", "Written for you", "Written for you"],
        ["Images", "Your photos", "Your photos and stock photos", "Stock photos and custom graphics"],
        ["Videos", "No", "We add your videos", "1 short video made for you"],
      ],
    },
    {
      title: "Features",
      rows: [
        ["Customer login", "Yes", "Yes", "Yes, with user types"],
        ["Notifications", "No", "Yes", "Yes"],
        ["Online payments", "No", "Yes", "Yes"],
        ["Admin panel", "No", "Yes", "Advanced"],
        ["Live tracking, chat and maps", "No", "No", "Yes"],
        ["Customisation", "Colours, text and photos", "Design and layout", "Design, layout and features"],
      ],
    },
    {
      title: "App stores and hosting",
      rows: [
        ["Store publishing", "Google Play", "Google Play and App Store", "Google Play and App Store"],
        ["Store page text and pictures", "Yes", "Yes", "Yes"],
        ["Hosting setup", "Shared", "Shared", "Dedicated"],
        ["Business email setup", "No", "Up to 3 addresses", "Up to 10 addresses"],
      ],
    },
    {
      title: "Technology, support and handover",
      rows: [
        ["Built with", "React Native or Flutter", "React Native or Flutter, and Node.js", "Chosen for your app, with Node.js"],
        ["Free maintenance after launch", "15 days", "1 month", "3 months"],
        ["Shallavar CRM for up to 3 people", "Can be added", "2 weeks free", "2 months free"],
        ["Handover", "Code on request", "Code on request", "Complete design files and code"],
      ],
    },
  ],
};

export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
/** What a client pays, in rupees. */
export const payNow = (p: Pack, offerOn: boolean) => (offerOn && p.offer ? Math.floor((p.price * (100 - OFFER_PERCENT)) / 100) : p.price);
export const packPrice = (p: Pack, offerOn: boolean) => rupees(payNow(p, offerOn)) + (p.from ? "+" : "");

/** Explains the count used in the website packages. */
export const COMPONENT_NOTE = "A component is one building block of your website, such as a banner, photo gallery, price list, map or enquiry form.";

export const FAQS = [
  { q: "How much does a website cost in Bangalore?", a: "Our websites start from ₹19,999 for up to 30 components. A larger business website with a chatbot is ₹44,999, and an online store or web app starts from ₹74,999. Our Holiday offers take 10% off these two larger packages. You get a fixed quote before we begin." },
  { q: "How much does a mobile app cost?", a: "Our apps start from ₹79,999 for a simple Android app. An app for both Android and iPhone is ₹1,99,999, and larger apps start from ₹3,88,888. Our Holiday offers take 10% off these two larger packages." },
  { q: "How long does a mobile app take to build?", a: "A simple app takes 4 to 6 weeks and a full Android and iPhone app takes 8 to 12 weeks. You get a detailed timeline before we start." },
  { q: "Do you help after the site is live?", a: "Yes. Free maintenance after launch is 15 days with First Fold, 1 month with Full Fold and 3 months with Flight. Ongoing support plans start from ₹10,000 a month." },
  { q: "Do you work with startups and small businesses?", a: "Yes. Our First Fold package is made for small businesses and new founders who need a professional site without a big budget." },
  { q: "Can you redesign our existing website?", a: "Yes. We can improve the design, make it work well on phones, speed it up, fix its SEO and let you edit your own content." },
  { q: "Will I see the design before you build it?", a: `Yes. Every package includes UX design. You see each screen and ask for changes before we write any code. If you only need the design, our ${DESIGN_FIRST.name} plan is ${DESIGN_FIRST.price}, and we take that off the bill if we then build your website.` },
  { q: "Can my website have a chatbot?", a: "Yes. In the Full Fold website package, the chatbot answers common questions and links to your WhatsApp. In Flight, it also collects names and phone numbers for you. A chatbot can be added to First Fold too." },
  { q: "Do you handle the domain, hosting and email?", a: "Yes. Every website package includes buying and connecting your domain name and setting up hosting. Full Fold and Flight also include business email, such as info@yourbusiness.com. Everything is bought in your name, and you pay any fees at cost." },
  { q: "Do I get the design files and code?", a: "Yes. Flight includes a complete handover of the design files and code. With First Fold and Full Fold, you own the code and can ask us for it." },
  { q: "How do I start a project?", a: `Send us the enquiry form or call ${PHONE}. We talk through what you need for free, then send a clear proposal with a fixed price.` },
];

/** Live sample sites, one per kind of business and size. */
export const SAMPLES: [id: string, label: string][] = [
  ["dental", "Dental clinic"],
  ["skin", "Skin and hair clinic"],
  ["physio", "Physiotherapy"],
  ["homeopathy", "Homeopathy"],
  ["child", "Child specialist"],
  ["ayurveda", "Ayurveda"],
  ["pet", "Pet clinic"],
  ["gynae", "Women’s clinic"],
  ["clinic", "Family clinic"],
  ["law", "Law firm"],
  ["realestate", "Real estate"],
];
export const sampleUrl = (id: string, size: "pro" | "medium" | "basic") => `https://${id}-${size}.shallavar.com`;

export const ARTICLES = [
  { slug: "cloud-architecture-patterns", category: "Cloud & Infrastructure", title: "Cloud Architecture Patterns for High-Availability Applications", excerpt: "Cloud patterns that keep an app running as it grows from hundreds to millions of users, from serverless to microservices.", date: "2026-04-05", read: "9 min read" },
  { slug: "core-web-vitals-seo", category: "SEO & Performance", title: "Core Web Vitals: The Invisible Architecture of SEO Success", excerpt: "Google's Core Web Vitals measure how fast and smooth a website feels. See what they are and how they affect your ranking.", date: "2026-03-22", read: "5 min read" },
  { slug: "native-vs-cross-platform", category: "Mobile Development", title: "Native vs. Cross-Platform: Choosing the Right Mobile Strategy", excerpt: "We break down the trade-offs between native iOS and Android development and cross-platform frameworks.", date: "2026-03-08", read: "8 min read" },
  { slug: "editorial-design-digital", category: "Design", title: "Editorial Design: Applying Print Luxury to Digital Experiences", excerpt: "Learn how editorial design principles turn functional interfaces into memorable narratives.", date: "2026-02-20", read: "7 min read" },
  { slug: "why-modern-tech-stacks", category: "Technology", title: "Why Modern Tech Stacks Are the Backbone of Scalable Digital Products", excerpt: "From React to Next.js, the tools we choose shape what's possible. See why modern frameworks allow faster changes, better SEO and strong performance.", date: "2026-02-03", read: "5 min read" },
  { slug: "the-future-of-digital-excellence", category: "Digital Strategy", title: "The Future of Digital Excellence: Why Premium Design Matters in 2026", excerpt: "First impressions happen in milliseconds. Discover why good design and engineering separate market leaders from the noise.", date: "2026-01-15", read: "6 min read" },
];

export const longDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
