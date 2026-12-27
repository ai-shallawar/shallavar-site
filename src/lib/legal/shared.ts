/** A paragraph, or a list of points. */
export type LegalBlock = string | string[];
export type LegalSection = { id: string; title: string; body: LegalBlock[] };

/** The date shown on the terms and the privacy policy. Change it whenever either of them changes. */
export const LEGAL_DATE = "2026-12-27";
/** The version people agree to, saved with every enquiry. Raise the number for a second change on the same day. */
export const LEGAL_VERSION = `${LEGAL_DATE} v2`;
export const ADDRESS = "No. 147, 1st Block, Kaggalipura, Bengaluru 560116, Karnataka, India";
export const POLICIES = [
  { label: "Terms and Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];
