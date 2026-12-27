/** Shallavar CRM, the product at crm.shallavar.com. The words match the CRM's own starting settings. */
export const CRM_URL = "https://crm.shallavar.com";
/** What a demo request is called in the enquiry. */
export const CRM_NEED = "A CRM demo";

/** Monthly plans, before GST. The lead limits are set for each customer in the CRM under Customers. */
export const CRM_PLANS = [
  { name: "Small team", price: 999, people: 3, best: "For an owner and one or two helpers.", points: ["Up to 3 people", "Up to 2,000 leads", "Your own enquiry form and QR code", "Ready WhatsApp messages and follow-ups", "Help to bring in your old list"] },
  { name: "Growing team", price: 1999, people: 10, best: "For a sales or office team.", points: ["Up to 10 people", "Up to 5,000 leads", "Your own enquiry form and QR code", "Ready WhatsApp messages and follow-ups", "Help to bring in your old list"] },
];
/** The same prices as a sentence, for answers and the chat. */
export const CRM_PRICE = `It is a monthly plan: ${CRM_PLANS.map((p) => `₹${p.price.toLocaleString("en-IN")} a month for up to ${p.people} people`).join(" and ")}. GST is extra where it applies.`;

export const CRM_STEPS = [
  { id: "leads", title: "Enquiries land in one list", text: "From your own enquiry form, or a list you bring in from Excel or Google Sheets.", alt: "The Leads screen, with new enquiries at the top" },
  { id: "message", title: "The message is ready", text: "Check it, tap once, and it opens in WhatsApp for you to send.", alt: "One lead with a ready message and a Send on WhatsApp button" },
  { id: "today", title: "Follow-ups come back to you", text: "No reply? The name returns to your list after 3 days, or on the day you pick.", alt: "The Home screen, with today’s enquiries and follow-ups" },
  { id: "team", title: "You see who did what", text: "Messages, calls, late follow-ups and closed deals for each person.", alt: "The Team screen, with a row of numbers for each person" },
];

type Fit = { id: string; label: string; business: string; customer: string; asks: string; about: string; next: string; types: string[] };
export const CRM_FITS: Fit[] = [
  { id: "interior", label: "Interiors and construction", business: "Nest Interiors", customer: "Asha", asks: "Hi, I need a kitchen for my flat.", about: "a kitchen", next: "site visit", types: ["Homes and flats", "Villas", "Offices", "Builders"] },
  { id: "realestate", label: "Real estate", business: "Green Acre Homes", customer: "Rohit", asks: "Is the 2 BHK still available?", about: "a 2 BHK", next: "site visit", types: ["Buyers", "Sellers", "Tenants", "Investors"] },
  { id: "clinic", label: "Clinics", business: "City Care Clinic", customer: "Neha", asks: "I want to book a check-up.", about: "a check-up", next: "appointment", types: ["New patients", "Old patients", "Families", "Companies"] },
  { id: "education", label: "Coaching and training", business: "Bright Classes", customer: "Manoj", asks: "When does the next batch start?", about: "the next batch", next: "demo class", types: ["School students", "College students", "Working people", "Parents"] },
  { id: "events", label: "Events and weddings", business: "Mandap Events", customer: "Fatima", asks: "We have a wedding in May, 300 guests.", about: "a wedding", next: "meeting", types: ["Weddings", "Birthdays", "Company events", "Venues"] },
  { id: "trade", label: "Shops and wholesale", business: "Sri Traders", customer: "Naveen", asks: "Please send the price for 200 pieces.", about: "200 pieces", next: "meeting", types: ["Shops", "Dealers", "Companies", "Hotels"] },
];

export const CRM_FEATURES = [
  { title: "Bring your old list", desc: "Paste it from Excel or Google Sheets. A phone number that is already there is not added twice." },
  { title: "Your own enquiry form", desc: "You get a link and a QR code. Put them on your website, your shop counter or your Instagram page." },
  { title: "Share leads with your team", desc: "Pick which leads, how many, and who gets them. Move them to someone else at any time." },
  { title: "Every lead has a history", desc: "Each message, call and note stays with the lead, with the name of the person and the time." },
  { title: "Nothing to install", desc: "It opens in the browser on a phone or computer. You can also add it to your phone’s home screen." },
  { title: "Your data is yours", desc: "Each business is kept separate from the others. Download all your leads whenever you want." },
];

export const CRM_FAQS = [
  { q: "What is a CRM?", a: "It is one place for everyone who asks about your business. You see who they are, what they want, who spoke to them last and when to contact them again." },
  { q: "Does it send WhatsApp messages by itself?", a: "No. It writes the message and opens it in your own WhatsApp, and you press send. Customers get it from your number." },
  { q: "How much does it cost?", a: `${CRM_PRICE} You pay month by month, and nothing is charged automatically.` },
  { q: "Is it free with a website or app?", a: "For a time, yes. Our Flight package includes 2 months free and Full Fold includes 2 weeks free, for up to 3 people. After that you choose whether to take the monthly plan." },
  { q: "What happens in the demo?", a: "We open the CRM on a call, set up for your kind of business with made-up customers. You see how a normal day works and ask anything." },
  { q: "How do we start?", a: "We add your business and your Google account. You sign in, check your messages, bring in your list and add your team." },
  { q: "What happens if we stop?", a: "The plan ends by itself, with nothing to cancel. Your admin can still download all your leads, and everything opens again if you renew." },
  { q: "Can each person see only their own leads?", a: "Yes. For each person, you choose whether they see all leads or only the ones given to them." },
];
