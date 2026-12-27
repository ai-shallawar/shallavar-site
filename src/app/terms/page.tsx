import JsonLd from "@/components/JsonLd";
import LegalPage from "@/components/LegalPage";
import { TERMS } from "@/lib/legal/terms";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/terms",
  title: "Terms and Conditions | Shallavar Technologies",
  description: "The full terms for Shallavar websites, apps, design, support and Shallavar CRM: payment, changes, ownership, technical failures, refunds and limits of responsibility.",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Terms and Conditions", "/terms"]])} />
      <LegalPage title="Terms and Conditions" lead="The full agreement for our websites, apps, design, hosting setup, support and Shallavar CRM." sections={TERMS} />
    </>
  );
}
