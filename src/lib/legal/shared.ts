/** A paragraph, or a list of points. */
export type LegalBlock = string | string[];
export type LegalSection = { id: string; title: string; body: LegalBlock[] };

/** The version people agree to. It is saved with every enquiry: change it whenever the terms or the privacy policy change. */
export const LEGAL_VERSION = "2026-12-27";
export const ADDRESS = "No. 147, 1st Block, Kaggalipura, Bengaluru 560116, Karnataka, India";
export const POLICIES = [
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];
