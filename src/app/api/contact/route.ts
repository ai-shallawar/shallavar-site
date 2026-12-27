import { after, NextResponse } from "next/server";
import { Resend } from "resend";
import { saveEnquiry, type Enquiry } from "@/lib/enquiries";
import { enquiryHtml, enquiryText } from "@/lib/enquiry-email";
import { sendToHq, trailOf } from "@/lib/hq";
import { LEGAL_VERSION } from "@/lib/legal/shared";
import { EMAIL, PHONE } from "@/lib/site";

const LIMITS: Record<keyof Enquiry, number> = {
  name: 120,
  phone: 30,
  email: 200,
  company: 160,
  service: 80,
  budget: 80,
  message: 5000,
  visits: 1500,
};

const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

const decodeCity = (s: string) => {
  try {
    return decodeURIComponent(s).slice(0, 60);
  } catch {
    return "";
  }
};

async function sendEmail(enquiry: Enquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const { error } = await new Resend(key).emails.send({
    from: "Shallavar Contact <no-reply@shallavar.com>",
    to: [process.env.CONTACT_FORM_TO_EMAIL || "ai.shallavar@gmail.com"],
    ...(enquiry.email && { cc: [enquiry.email], replyTo: enquiry.email }),
    subject: `New enquiry from ${enquiry.name}${enquiry.service ? `: ${enquiry.service}` : ""}`,
    text: enquiryText(enquiry, LEGAL_VERSION),
    html: enquiryHtml(enquiry, LEGAL_VERSION),
  });
  // Resend reports problems in the result instead of throwing
  if (error) throw new Error(error.message);
  return true;
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    const isJson = request.headers.get("content-type")?.includes("application/json");
    raw = isJson ? await request.json() : Object.fromEntries(await request.formData());
    if (!raw || typeof raw !== "object") throw new Error("Not an object");
  } catch {
    return fail("We couldn’t read that form. Please try again.");
  }

  const thanks = NextResponse.json({ success: true, message: "Thank you. We’ve got your enquiry and will call you back soon." });

  // People never see this field, so only bots fill it in
  if (raw.website) return thanks;

  const enquiry = Object.fromEntries(
    Object.entries(LIMITS).map(([k, max]) => [k, (typeof raw[k] === "string" ? (raw[k] as string) : "").trim().slice(0, max)]),
  ) as Enquiry;

  if (raw.agree !== "yes") return fail("Please tick the box to agree to our Terms and Conditions and Privacy Policy. If you cannot see it, refresh the page.");
  if (!enquiry.name) return fail("Please tell us your name.");
  if (!enquiry.phone && !enquiry.email) return fail("Please leave a phone number or an email so we can reply.");
  if (enquiry.phone && !/^[0-9+() .-]{7,30}$/.test(enquiry.phone)) return fail("That phone number doesn’t look right. Please check it.");
  if (enquiry.email && !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(enquiry.email)) return fail("That email address doesn’t look right. Please check it.");

  // The city is a guess from the internet address, added only for people who accepted cookies
  const city = enquiry.visits ? decodeCity(request.headers.get("x-vercel-ip-city") ?? "") : "";
  if (city) enquiry.visits += `\nCity: ${city}`;

  // Also a lead in the HQ dashboard. The visitor waits for it only if saving and email both fail
  const inHq = sendToHq(request, {
    name: enquiry.name,
    phone: enquiry.phone,
    email: enquiry.email,
    wants: enquiry.service,
    facts: [["Business", enquiry.company], ["Budget", enquiry.budget]],
    message: enquiry.message,
    trail: trailOf(request, raw.trail, city),
  });
  after(() => inHq);

  // Save and email side by side, so one failing never loses the enquiry
  const [saved, emailed] = await Promise.allSettled([saveEnquiry(enquiry, LEGAL_VERSION), sendEmail(enquiry)]);
  if (saved.status === "rejected") console.error("Enquiry not saved:", saved.reason);
  if (emailed.status === "rejected") console.error("Enquiry not emailed:", emailed.reason);

  const reached = [saved, emailed].some((r) => r.status === "fulfilled" && r.value);
  if (!reached && !(await inHq)) return fail(`We couldn’t send that just now. Please call ${PHONE} or email ${EMAIL}.`, 502);
  return thanks;
}
