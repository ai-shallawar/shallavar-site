/** Everything that differs from one business to the next. The chatbot itself holds no business text. */
export type BotConfig = {
  /** Shown at the top of the chat. */
  name: string;
  tagline: string;
  /** The button that opens the chat. */
  openLabel: string;
  /** WhatsApp number with country code, digits only. */
  whatsapp: string;
  phone: string;
  /** Key of the first step. */
  start: string;
  /** Key of the step shown when a typed question matches nothing. */
  fallback: string;
  /** Key of the step that asks for a phone number. Also used when a visitor types their number. */
  callback: string;
  steps: Record<string, BotStep>;
  /** Words that lead a typed question to a step. End a word with * to match its longer forms. */
  topics: { words: string[]; step: string }[];
  /** Shown under the name and phone fields. */
  consent: string;
  /** Any CSS colours. Leave out to keep the defaults. */
  colors?: { main?: string; dark?: string; soft?: string };
};

export type BotStep = {
  say: string[];
  links?: { label: string; href: string }[];
  options?: { label: string; step: string }[];
  /** Shows the name and phone fields. The text is passed on as what the visitor wants. */
  lead?: string;
};

export type BotLead = { name: string; phone: string; service: string; message: string; website: string };
export type LeadResult = { ok: boolean; text: string };
