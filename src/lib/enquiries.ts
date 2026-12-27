import { neon } from "@neondatabase/serverless";

export type Enquiry = {
  name: string;
  phone: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  /** How they used the website, only from people who accepted cookies. */
  visits: string;
};

let ready: Promise<unknown> | null = null;

/** Saves an enquiry in Neon, with the version of the terms and privacy policy the person agreed to. Returns false when no database is connected. */
export async function saveEnquiry(e: Enquiry, agreed: string): Promise<boolean> {
  const url = process.env.DATABASE_URL;
  if (!url) return false;
  const sql = neon(url);
  // The table is created on first use, so there is nothing to set up by hand
  ready ??= sql`
    create table if not exists enquiries (
      id bigint generated always as identity primary key,
      created_at timestamptz not null default now(),
      name text not null,
      phone text not null default '',
      email text not null default '',
      company text not null default '',
      service text not null default '',
      budget text not null default '',
      message text not null default ''
    )`
    .then(() => sql`alter table enquiries add column if not exists agreed text not null default '', add column if not exists visits text not null default ''`)
    .catch((error) => {
      ready = null;
      throw error;
    });
  await ready;
  await sql`
    insert into enquiries (name, phone, email, company, service, budget, message, visits, agreed)
    values (${e.name}, ${e.phone}, ${e.email}, ${e.company}, ${e.service}, ${e.budget}, ${e.message}, ${e.visits}, ${agreed})`;
  return true;
}
