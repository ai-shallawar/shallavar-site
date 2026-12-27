import { EMAIL, PHONE } from "@/lib/site";
import { ADDRESS, type LegalSection } from "./shared";

/** The full Privacy Policy. Every statement here must stay true to what the site does: update it when a form, tool or supplier changes. */
export const PRIVACY: LegalSection[] = [
  {
    id: "about",
    title: "About this policy",
    body: [
      `This policy explains what personal details Shallavar Technologies, ${ADDRESS}, collects, why we collect them, who can see them, how long we keep them and what you can ask us to do.`,
      "It covers shallavar.com, our website chat, our enquiry forms, our quotation links, our sample websites, Shallavar CRM, and our calls, emails and WhatsApp messages with you.",
      "It does not cover websites and apps that we build for our clients. Each client decides how those are used and has its own privacy policy.",
      "We follow the Indian laws that apply to us, including the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023 as its parts come into force.",
    ],
  },
  {
    id: "consent",
    title: "Your agreement",
    body: [
      "When you send us an enquiry or confirm a quotation, we ask you to tick a box to say that you agree to this policy and to our Terms and Conditions. The box is never ticked for you.",
      "We save the version you agreed to with your enquiry. When you confirm a quotation on WhatsApp, your message records that you agreed and when.",
      "You may choose not to give us your details. You can still read our website, but we cannot call you back, send a quotation or do work for you without them.",
      "You can take back your agreement at any time by writing to us. This does not affect what was done before that, or details that we must keep by law or need to finish a contract with you.",
    ],
  },
  {
    id: "what-you-give",
    title: "Details you give us",
    body: [
      [
        "Enquiry form: your name and phone number, and, if you fill them in, your email, business name, budget, package or service, and message.",
        "Website chat: your name and phone number if you ask us to call you, together with the topic you chose or asked about, and your visits if you accepted cookies. If you only read the answers, your chat is not sent to us.",
        "Calls, WhatsApp, SMS and email: your number or address and what you tell us or send us.",
        "Quotations and invoices: your name, phone number, address, the work, prices, payments received and your GST number if you give it.",
        "Projects: the content, documents, access and contact details of your team that we need for the work.",
        "Feedback and complaints: what you tell us and our reply.",
      ],
      "Please do not send passwords, card numbers, one-time codes, Aadhaar numbers, health details or other sensitive information through our form or chat. If we need access to an account, we will agree a safe way with you.",
      "If you give us another person’s details, you must have their permission.",
    ],
  },
  {
    id: "automatic",
    title: "Details collected automatically",
    body: [
      "When you visit our website, our own visitor counter records the following without any cookies:",
      [
        "the page you open, and the website or advertisement that sent you to us;",
        "whether you use a phone, tablet or computer, and your country;",
        "taps on our call, WhatsApp, email and booking links;",
        "the time, and a code that changes every day and lets us count visitors.",
      ],
      "Your internet address and browser type are used for a moment to make that daily code. Our visitor counter does not save them, and the code is not used to find out who you are.",
      "If you accept cookies, we can also see your repeat visits, the order of the pages you open and your approximate city, as explained under cookies below.",
      "Our hosting company also measures how fast pages load and keeps technical logs, which can include internet addresses, to run and protect the website.",
      "If we send you a link to a sample website or a quotation, we may be able to see that the link was opened.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and storage in your browser",
    body: [
      "On your first visit we ask if we may use cookies. You can accept or reject them, and the website works fully either way. We do not use advertising cookies, and we do not share cookie details with advertisers.",
      "If you accept, we use:",
      [
        "a cookie with a random visitor code, kept for 180 days, which lets us see that the same browser came back. It covers the pages you opened earlier that day, too;",
        "a short list, kept in your browser, of how you found us, including the advertisement, how many times and when you visited, the last 15 pages you opened, how long you spent on them, which packages and parts of a page you looked at longest, and whether you tapped our call, WhatsApp or email links. It is sent to us only if you send an enquiry, and is then kept with it, together with your device type and approximate city.",
      ],
      "With the visitor code we see the pages you open, the times, the website or advertisement that sent you, your device type, your country and approximate city, and taps on our contact links. This does not tell us your name or phone number. If you send us an enquiry, we can link these visits to you, so that we understand what you need, answer the enquiries that look most urgent first, and learn which websites and advertisements bring us customers. A person always decides how we reply to you. After 180 days we remove the visitor code and city from our visit records.",
      "If you reject, we store none of this. We count your visit only without cookies.",
      "You can change your answer at any time with “Cookie settings” at the bottom of every page. Rejecting there removes the visitor code and the list from your browser. Write to us if you also want us to delete the visits already recorded.",
      "We also keep a few small items in your browser that the website needs to work:",
      [
        "your answer to the cookie question, for 180 days;",
        "your chat messages, and whether the chat has already greeted you. They are cleared when you refresh the page or close the tab;",
        "whether you turned moving pictures on. This stays until you turn it off or clear your browser.",
      ],
      "You can clear or block these in your browser settings. The website will still open.",
      "Our staff dashboard, which is not for the public, uses a cookie to keep our team signed in.",
      "If you leave our website for another one, such as WhatsApp, Instagram, LinkedIn or X, that company may use its own cookies.",
    ],
  },
  {
    id: "other-sources",
    title: "Details from other sources",
    body: [
      "To find businesses that may need a website, we may collect business details that are already public, such as a business name, phone number, area, rating and website from its public listing.",
      "We use them only to introduce our services. If you do not want to hear from us, reply “stop” or write to us, and we will not contact you again about our services.",
      "We may also get your details from someone who recommends us to you or you to us.",
    ],
  },
  {
    id: "why",
    title: "Why we use your details",
    body: [
      [
        "to reply to you, call you back and understand what you need;",
        "to prepare estimates, quotations, contracts and invoices;",
        "to plan, build, test, launch and support your work;",
        "to take payments, keep accounts and follow tax laws;",
        "to send you important messages about your project, renewals, security or changes to our terms;",
        "to tell you about our services and offers, which you can stop at any time;",
        "to see which pages are useful and to improve our website;",
        "to stop spam, fraud, attacks and misuse;",
        "to settle disputes, protect our rights and follow the law.",
      ],
      "We use your details because you agreed, because we need them for a contract or a request you made, because the law requires it, or for another use that the law allows.",
      "We do not sell your details. We do not rent them to advertisers. We do not make decisions about you by computer alone that have a legal or similar effect on you.",
    ],
  },
  {
    id: "sharing",
    title: "Who can see your details",
    body: [
      "Inside our business, only people who need your details for their work can see them.",
      "We use these kinds of companies to run our business. They handle details for us or under their own terms:",
      [
        "website hosting, speed measurement and technical logs: Vercel;",
        "database for enquiries, visitor counts and Shallavar CRM: Neon;",
        "hosting for Shallavar CRM: Netlify;",
        "sending enquiry emails: Resend;",
        "email, documents, sheets and billing records: Google;",
        "messages and calls: WhatsApp and telephone companies;",
        "banks, payment companies, accountants and advisers, when needed;",
        "domain, hosting, app store and other suppliers, when we set something up for you;",
        "freelancers and partners who work on your project and must keep it private.",
      ],
      "If you give your email in our enquiry form, a copy of your enquiry is also sent to that address.",
      "We may share details with the police, a court or an authority when the law requires it, or when it is needed to protect someone’s safety or our legal rights.",
      "If our business is sold, joined with another or reorganised, details may pass to the new owner, who must follow this policy.",
      "We may share other details when you ask us to or agree to it.",
    ],
  },
  {
    id: "abroad",
    title: "Details stored outside India",
    body: [
      "Some of the companies listed above work from, or store information in, other countries, including the United States. By using our services you agree that your details may be handled there.",
      "We choose established companies and follow any limits that the Indian government places on sending personal data to other countries.",
    ],
  },
  {
    id: "how-long",
    title: "How long we keep details",
    body: [
      "We keep personal details only for as long as we need them for the reasons in this policy, and then delete them or remove what identifies you.",
      [
        "Enquiries that do not become projects: while we may still be able to help you, or until you ask us to delete them.",
        "Quotations, invoices and accounts: for the time that tax and accounting laws require. GST law asks for at least 72 months from the due date of the annual return for that year.",
        "Leads kept in Shallavar CRM: while the business has a plan, and for at least 90 days after it ends, unless that business asks us to delete them sooner.",
        "Project files and messages: during the project, and afterwards for support, legal and record purposes.",
        "Visitor counts: for as long as they help us to compare how our website is used. If you accepted cookies, the visitor code and city are removed after 180 days.",
        "Requests to stop messages: as long as needed, so that we remember not to contact you.",
      ],
      "Copies in backups and technical logs may stay for a short time after deletion. We may keep details longer if there is a dispute, a claim or a legal order.",
    ],
  },
  {
    id: "security",
    title: "How we protect your details",
    body: [
      "We take reasonable steps to protect your details. Our website uses a secure connection. Our staff tools need a sign-in, and each person sees only the areas they are given. We limit who has access to enquiries and billing records.",
      "No website, email, phone network or storage system is completely safe, so we cannot promise that your details will never be lost, seen or misused by someone breaking the law. As far as the law allows, our responsibility is limited as explained in our Terms and Conditions.",
      "Please protect yourself too. Keep your devices updated, never share one-time codes, and check that a message really comes from us. We will never ask you for a bank password, card PIN or one-time code.",
      "Your quotation link opens without a password so that it is easy to use. Anyone who has the link can see the quotation, so share it with care.",
    ],
  },
  {
    id: "breach",
    title: "If something goes wrong",
    body: [
      "If we learn of a leak or misuse of personal details that we hold, we will act to stop it, find out what happened and reduce the harm.",
      "We will tell the people affected and the authorities when and how the law requires, and explain what happened, what we are doing and what you can do.",
      "If you think that your details have been misused, please contact us at once.",
    ],
  },
  {
    id: "rights",
    title: "Your choices and rights",
    body: [
      "You can ask us to:",
      [
        "tell you what details we hold about you, how we use them and who we shared them with;",
        "correct, complete or update them;",
        "delete them when we no longer need them and no law tells us to keep them;",
        "stop using them for messages about our services;",
        "take back an agreement you gave;",
        "record a person who can use these rights for you if you die or cannot act;",
        "look into a complaint.",
      ],
      `Write to ${EMAIL} from the email or phone number we know you by, and tell us what you need. We may ask a question to be sure that it is really you. There is no charge for a normal request.`,
      "We will reply as soon as we can and within one month. If we cannot do what you ask, we will tell you why.",
      "Please give true details, do not pretend to be someone else, and do not make false complaints.",
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      "Our services are for businesses and adults. We do not knowingly collect details from anyone under 18. If you believe that a child has sent us details, tell us and we will delete them.",
    ],
  },
  {
    id: "clients-data",
    title: "Details we handle for our clients",
    body: [
      "When we build or support a client’s website or app, we may see details of that client’s customers. We use them only as the client asks and only for that work.",
      "If you are a customer of one of our clients, please contact that business about your details. If you write to us, we will pass your request on where we can.",
    ],
  },
  {
    id: "crm",
    title: "Shallavar CRM",
    body: [
      "Businesses use Shallavar CRM, at crm.shallavar.com, to keep details of people who may buy from them. Each business decides whose details it keeps and why. We keep them for that business and act on its instructions.",
      [
        "About the business and its team, we keep the business name, the names, email addresses and phone numbers of its people, its plan, and what each person does with a lead, such as a message, call or note, with the time.",
        "About its leads, we keep what the business adds or what a person writes in its enquiry form, such as a name, phone number, email, area and what they need.",
        "In our own screens we see the business, its owner’s contact details, its plan, how many people and leads it has, and when it was last used. We look at the leads themselves only to fix a problem, when the business asks us to, or when the law requires it.",
        "Each business’s leads are kept apart from those of other businesses. We do not sell them or use them for our own marketing.",
        "Team members sign in with Google. We receive their email address, never their password.",
        "The CRM uses cookies only to keep people signed in and to remember how they left the menu. Our visitor counter does not run there.",
      ],
      "If a business has your details in its CRM, please ask that business to show, correct or delete them. If you write to us, we will pass your request on.",
    ],
  },
  {
    id: "links",
    title: "Links to other websites",
    body: [
      "Our website links to other websites and services. Their own policies apply there, and we are not responsible for how they handle your details. Please read their policies before you share anything.",
    ],
  },
  {
    id: "abroad-visitors",
    title: "Visitors from other countries",
    body: [
      "We work from India, and Indian law applies to this policy. If the law where you live gives you further rights that must be respected, we will respect them. Tell us your country when you write to us.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "We may update this policy when our website, tools or the law changes. The date at the top shows the latest version. If a change is important and we have your contact details for an active project, we will tell you.",
      "If we want to use your details for a new reason that needs your agreement, we will ask you first.",
    ],
  },
  {
    id: "contact",
    title: "Contact and complaints",
    body: [
      `For any question, request or complaint about your details, contact the Grievance Officer, Shallavar Technologies, ${ADDRESS}. Email ${EMAIL}. Phone ${PHONE}.`,
      "We will look into your complaint and reply within one month. If you are not satisfied, you can go to the authority that the law provides for, including the Data Protection Board of India once it accepts such complaints.",
    ],
  },
];
