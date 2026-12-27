import JsonLd from "@/components/JsonLd";
import LegalPage from "@/components/LegalPage";
import { PRIVACY } from "@/lib/legal/privacy";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/privacy",
  title: "Privacy Policy | Shallavar Technologies",
  description: "What personal details Shallavar collects, why, who can see them, how long we keep them and how to ask us to correct or delete them.",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([["Privacy Policy", "/privacy"]])} />
      <LegalPage title="Privacy Policy" lead="What details we collect, why we need them, who can see them and what you can ask us to do." sections={PRIVACY} />
    </>
  );
}
