import { CRM_NEED } from "@/lib/crm";
import { POLICIES } from "@/lib/legal/shared";
import { DESIGN_FIRST, FAQS, PACKS, PHONE, SAMPLES, packPrice, rupees, sampleUrl, type Pack, type PackKind } from "@/lib/site";
import { plain } from "./match";
import type { BotConfig, BotStep, Smart } from "./types";

/** Prices and answers come from lib/site.ts, so the chat always matches the pages. */
const price = (p: Pack, offerOn: boolean) => packPrice(p, offerOn) + (offerOn && p.offer ? ` (regular price ${rupees(p.price)})` : "");
const packs = (kind: PackKind, offerOn: boolean) => PACKS[kind].map((p) => `${p.name}${p.recommended ? " (recommended)" : ""}, ${price(p, offerOn)}: ${p.points.join(". ")}.`);
const answer = (question: string) => {
  const found = FAQS.find((f) => f.q.startsWith(question));
  if (!found) throw new Error(`No FAQ starts with "${question}"`);
  return found.a;
};
const samples = (ids: string[]) =>
  SAMPLES.filter(([id]) => ids.includes(id)).map(([id, label]) => ({ label, href: sampleUrl(id, "pro") }));

const CALL = { label: "Call me back", step: "call" };
const MENU = { label: "Main menu", step: "menu" };

const CRM_SAY = [
  "Shallavar CRM keeps every enquiry in one list. The WhatsApp message is ready to send, and the name comes back when it is time to follow up.",
  "You can share leads with your team and see who did what. It works on phone and computer.",
  "The price depends on how many people will use it. We show it to you in a free demo.",
];
const CRM_LINKS = [{ label: "See the CRM", href: "/crm" }];
const CRM_OPTIONS = [{ label: "Book a free demo", step: "crmcall" }, MENU];

const menu: BotStep["options"] = [
  { label: "I need a website", step: "website" },
  { label: "I need an app", step: "app" },
  { label: "See sample sites", step: "work" },
  { label: "Prices", step: "price" },
  { label: "Get a chatbot like this", step: "chatbot" },
  { label: "A CRM for my team", step: "crm" },
  { label: "Something else", step: "more" },
];

/** Words visitors use for a business that we have a live sample for. */
const SAMPLE_WORDS: Record<string, RegExp> = {
  dental: /dent(al|ist)|teeth/, skin: /skin|dermat|hair (clinic|transplant)|cosmet/, physio: /physio/, homeopathy: /homeo/, child: /p(a)?ediatric|child|kids clinic/,
  ayurveda: /ayurved/, pet: / vet |veterinar| pet | pets |animal clinic/, gynae: /gyna?ec|women s clinic|maternity/, law: /lawyer|advocate|law firm|legal/, realestate: /real estate|realtor|propert|builder/,
};
/** Businesses that we can build for but have no live sample of. */
const OTHERS = /restaurant|cafe|bakery|hotel|salon|spa|gym|yoga|school|college|tuition|coaching|photograph\w*|jewell?er\w*|boutique|travel|interior\w*|architect\w*|event\w*|wedding\w*|furniture|pharmacy|catering/;

/** Finds the live sample that fits the visitor's business. */
const matchBusiness = (question: string, offerOn: boolean): Smart | null => {
  const text = plain(question);
  // "CRM for my clinic" is about the CRM, not a clinic website
  if (text.includes(" crm ")) return { say: CRM_SAY, cards: [{ kind: "links", links: CRM_LINKS }], options: CRM_OPTIONS };
  // Questions about these have their own answers
  if (/ (leads?|follow ups?|apps?|price\w*|cost\w*|much|chat ?bots?|how long|seo|hosting|domain|logo|redesign) /.test(text)) return null;
  const options: Smart["options"] = [{ label: "I want one like this", step: "webcall" }, { label: "Website prices", step: "webprice" }, MENU];
  const ids = Object.keys(SAMPLE_WORDS).filter((id) => SAMPLE_WORDS[id].test(text));
  if (ids.length) return { say: ["Here is a live sample you can open. Yours gets your own name, photos, colours and services."], cards: [{ kind: "links", links: samples(ids) }], options };
  const other = text.match(OTHERS)?.[0];
  const pick = PACKS.web.find((p) => p.recommended);
  if (!other || !pick) return null;
  return {
    say: [`Yes, we can build that. We don’t have a live ${other} sample yet, but you can open our other samples to see how we work.`, `We recommend ${pick.name} for most businesses. It is ${price(pick, offerOn)}.`],
    options: [{ label: "See sample sites", step: "work" }, { label: "Talk about my website", step: "webcall" }, { label: "Website prices", step: "webprice" }, MENU],
  };
};

/** `offer` is the Holiday offer in words, or null when none is on. */
export const shallavarBot = (offer: string | null): BotConfig => ({
  name: "Shallavar",
  tagline: "Automatic helper",
  openLabel: "Ask us",
  whatsapp: "919482137212",
  phone: PHONE,
  start: "hello",
  fallback: "unsure",
  callback: "call",
  consent: "We use your name and number to reply to you.",
  policies: POLICIES,
  smart: (question) => matchBusiness(question, offer !== null),
  hello: {
    first: "Chat with me",
    again: "Need help? Chat with me",
    picks: [{ label: "I need a website", step: "website" }, { label: "Prices", step: "price" }, { label: "See samples", step: "work" }, { label: "CRM", step: "crm" }],
  },
  steps: {
    hello: { say: ["Hi! I can show you samples, prices and how we build. What are you looking for?"], options: menu },
    menu: { say: ["What would you like to see?"], options: menu },
    website: {
      say: ["We build fast websites that look right on every screen and are easy to find on Google. What is it for?"],
      options: [
        { label: "Clinic", step: "clinic" },
        { label: "Law firm", step: "law" },
        { label: "Real estate", step: "realestate" },
        { label: "Online store", step: "store" },
        { label: "Another business", step: "webprice" },
        { label: "Redo my old site", step: "redesign" },
      ],
    },
    clinic: {
      say: ["These are live samples. Yours gets your own name, photos, colours and services."],
      links: samples(["dental", "skin", "physio", "homeopathy", "child", "ayurveda", "pet", "gynae", "clinic"]),
      options: [{ label: "Website prices", step: "webprice" }, { label: "I want one like this", step: "webcall" }, MENU],
    },
    law: {
      say: ["Here is a live sample. Yours gets your own name, photos, colours and services."],
      links: samples(["law"]),
      options: [{ label: "Website prices", step: "webprice" }, { label: "I want one like this", step: "webcall" }, MENU],
    },
    realestate: {
      say: ["Here is a live sample. Yours gets your own name, photos, colours and services."],
      links: samples(["realestate"]),
      options: [{ label: "Website prices", step: "webprice" }, { label: "I want one like this", step: "webcall" }, MENU],
    },
    store: {
      say: [`Online stores come in our ${PACKS.web[2].name} package, from ${price(PACKS.web[2], offer !== null)}.`, `${PACKS.web[2].points.join(". ")}.`],
      options: [{ label: "Talk about my store", step: "webcall" }, { label: "All website prices", step: "webprice" }, MENU],
    },
    app: {
      say: ["We design and build apps for Android and iPhone.", ...(offer ? [offer] : []), ...packs("app", offer !== null)],
      links: [{ label: "Compare app packages", href: "/pricing" }],
      options: [{ label: "Talk about my app", step: "appcall" }, { label: "How long does it take?", step: "time" }, MENU],
    },
    work: {
      say: ["Every sample is live, so you can open it and look around."],
      links: SAMPLES.map(([id, label]) => ({ label, href: sampleUrl(id, "pro") })),
      options: [{ label: "I want one like this", step: "webcall" }, { label: "Website prices", step: "webprice" }, MENU],
    },
    price: {
      say: ["The price is fixed before we start. Which prices do you want to see?"],
      options: [{ label: "Website prices", step: "webprice" }, { label: "App prices", step: "app" }, { label: "Design only", step: "design" }, { label: "Chatbot price", step: "chatbot" }, MENU],
    },
    webprice: {
      say: ["We have three website packages:", ...(offer ? [offer] : []), ...packs("web", offer !== null), "GST is extra where it applies."],
      links: [{ label: "Compare website packages", href: "/pricing" }],
      options: [{ label: "Talk about my website", step: "webcall" }, { label: "See sample sites", step: "work" }, MENU],
    },
    chatbot: {
      say: [
        "You’re using one now. We can put a chat like this on your website, with your name, colours, services and answers.",
        "In our Full Fold website package, it answers common questions at any hour and links to your WhatsApp. In Flight, it also collects names and phone numbers for you.",
        "It can also be added to First Fold, or to a website you already have. Ask us for a fixed price.",
      ],
      options: [{ label: "I want a chatbot", step: "botcall" }, { label: "Website prices", step: "webprice" }, MENU],
    },
    crm: { say: CRM_SAY, links: CRM_LINKS, options: CRM_OPTIONS },
    design: {
      say: [answer("Will I see the design"), `${DESIGN_FIRST.name} includes: ${DESIGN_FIRST.features.slice(0, 3).join(". ")}.`],
      links: [{ label: "See design plans", href: "/services/ui-ux-design" }],
      options: [{ label: "I only need the design", step: "designcall" }, { label: "Website prices", step: "webprice" }, MENU],
    },
    more: {
      say: ["Pick a question, or type your own below."],
      options: [
        { label: "How do I start?", step: "begin" },
        { label: "How long does it take?", step: "time" },
        { label: "Do I see the design first?", step: "design" },
        { label: "Help after launch", step: "support" },
        { label: "Do you work with small businesses?", step: "small" },
        CALL,
        MENU,
      ],
    },
    begin: { say: [answer("How do I start")], options: [CALL, MENU] },
    time: {
      say: [`Websites: ${PACKS.web.map((p) => `${p.name} is ${p.points[p.points.length - 1].toLowerCase()}`).join(", ")}.`, answer("How long does a mobile app")],
      options: [CALL, MENU],
    },
    hosting: { say: [answer("Do you handle the domain")], options: [{ label: "Website prices", step: "webprice" }, CALL, MENU] },
    content: {
      say: ["In Full Fold and Flight, we write your content, find images and design a new logo. Flight also includes a short video. In First Fold, we use your own text, photos and logo."],
      links: [{ label: "See everything you get", href: "/pricing" }],
      options: [{ label: "Website prices", step: "webprice" }, CALL, MENU],
    },
    handover: { say: [answer("Do I get the design files")], options: [{ label: "Website prices", step: "webprice" }, CALL, MENU] },
    support: { say: [answer("Do you help after")], options: [CALL, MENU] },
    small: { say: [answer("Do you work with startups")], options: [{ label: "Website prices", step: "webprice" }, CALL, MENU] },
    redesign: { say: [answer("Can you redesign")], options: [{ label: "Talk about my site", step: "redocall" }, MENU] },
    seo: {
      say: ["Every website package includes SEO, which helps people find you on Google. First Fold has the basics. Full Fold and Flight have the full setup."],
      options: [{ label: "Website prices", step: "webprice" }, CALL, MENU],
    },
    contact: {
      say: [`Call us on ${PHONE}, message us on WhatsApp below, or leave your number and we’ll call you.`],
      links: [{ label: "Contact page", href: "/contact" }],
      options: [CALL, MENU],
    },
    unsure: {
      say: ["I’m an automatic helper and don’t have an answer for that. A person can help: use the WhatsApp link below, or ask us to call you."],
      options: [CALL, MENU],
    },
    call: { say: ["Leave your name and number, and we’ll call you back."], lead: "Call back from chat", options: [MENU] },
    webcall: { say: ["Good choice. Leave your name and number, and we’ll call you to talk it through for free."], lead: "A website", options: [MENU] },
    appcall: { say: ["Leave your name and number, and we’ll call you to talk through your app for free."], lead: "A mobile app", options: [MENU] },
    redocall: { say: ["Leave your name and number, and we’ll call you to talk about your current site."], lead: "Website redesign", options: [MENU] },
    designcall: { say: ["Leave your name and number, and we’ll call you to talk about your design."], lead: "UI/UX design", options: [MENU] },
    crmcall: { say: ["Leave your name and number, and we’ll call you to fix a time for the demo."], lead: CRM_NEED, options: [MENU] },
    botcall: { say: ["Leave your name and number, and we’ll call you to plan your chatbot."], lead: "A website chatbot", options: [MENU] },
  },
  topics: [
    { step: "chatbot", words: ["chatbot*", "chat bot*", "bot", "bots", "like this chat"] },
    { step: "crm", words: ["crm", "crm demo", "crm price*", "crm cost*", "lead", "leads", "lead management", "follow up*", "manage enquiries", "manage customers", "sales team"] },
    { step: "price", words: ["price*", "pricing", "cost*", "rate", "rates", "charge*", "package*", "budget", "how much", "fees", "kitna", "eshtu", "bele", "daam", "keemat", "ಬೆಲೆ", "ಎಷ್ಟು", "कीमत", "कितना", "விலை", "ధర"] },
    { step: "webprice", words: ["offer*", "discount*"] },
    { step: "webprice", words: ["website price*", "website cost*", "cost of a website", "price of a website", "website package*", "much does a website", "much is a website", "much for a website"] },
    { step: "app", words: ["app", "apps", "android", "iphone", "ios", "mobile app*", "app price*", "app cost*", "much for an app", "much does an app", "cost of an app"] },
    { step: "website", words: ["website*", "web site", "site", "webpage", "landing page"] },
    { step: "store", words: ["store", "shop online", "online store", "online shop", "ecommerce", "e commerce", "sell online", "payment*", "shopping"] },
    { step: "clinic", words: ["clinic*", "doctor*", "dental", "dentist*", "hospital*", "physio*", "ayurved*", "homeopath*", "skin", "vet"] },
    { step: "law", words: ["law", "lawyer*", "advocate*", "legal"] },
    { step: "realestate", words: ["real estate", "property", "properties", "builder*", "realtor*", "plots"] },
    { step: "work", words: ["sample*", "demo*", "example*", "portfolio", "your work", "show me"] },
    { step: "time", words: ["how long", "how long does it take", "how many days", "how many weeks", "timeline", "delivery", "how fast", "how soon"] },
    { step: "support", words: ["support", "maintain*", "maintenance", "after launch", "updates"] },
    { step: "redesign", words: ["redesign*", "redo", "old site", "old website", "existing site", "existing website", "improve my"] },
    { step: "design", words: ["ux", "ui", "ui ux", "design", "designs", "designer", "figma", "wireframe*", "mockup*", "prototype*", "design first", "design price*", "design cost*"] },
    { step: "hosting", words: ["hosting", "domain*", "server", "business email", "ssl"] },
    { step: "content", words: ["content*", "writing", "image*", "photo*", "video*", "logo*"] },
    { step: "handover", words: ["source code", "code", "handover", "hand over", "design files", "own the"] },
    { step: "seo", words: ["seo", "google", "ranking", "rank"] },
    { step: "small", words: ["small business*", "startup*", "start up"] },
    { step: "begin", words: ["how do i start", "get started", "process", "begin", "next step*"] },
    { step: "contact", words: ["contact*", "phone", "number", "email", "address", "whatsapp", "where are you", "location", "office"] },
    { step: "call", words: ["call me", "call back", "callback", "talk to*", "speak to*"] },
    { step: "menu", words: ["hi", "hello", "hey", "menu", "namaste", "namaskara"] },
  ],
});
