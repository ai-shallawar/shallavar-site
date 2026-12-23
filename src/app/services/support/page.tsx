import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "Help desk", desc: "Message us anytime by WhatsApp, phone or email. We reply within 1 working day." },
  { title: "Bug fixing", desc: "Rapid identification and resolution of bugs with minimal business disruption." },
  { title: "Performance tuning", desc: "Systematic optimization of code, database queries, and server configurations." },
  { title: "Security updates", desc: "Regular security patches, vulnerability scans, and dependency updates." },
  { title: "Feature development", desc: "Ongoing feature additions and enhancements based on user feedback." },
  { title: "Monthly reports", desc: "Detailed reports on uptime, performance, issues resolved, and recommendations." },
];

const techStack = [
  "AWS", "Docker", "GitHub", "Datadog", "Sentry",
  "Jira", "Slack", "PostgreSQL", "Redis", "Nginx"
];

const pricing = [
  {
    name: "Basic Support",
    price: "₹10,000/mo",
    desc: "Essential maintenance and support",
    features: ["Email Support", "Bug Fixes", "Monthly Report", "Security Updates"],
  },
  {
    name: "Premium Support",
    price: "₹25,000/mo",
    desc: "Priority support with faster response",
    features: ["Priority Phone Support", "Performance Tuning", "Feature Updates", "Monthly Reports", "Backup Management"],
    popular: true,
  },
  {
    name: "Enterprise Support",
    price: "₹50,000/mo",
    desc: "Comprehensive support with dedicated team",
    features: ["Dedicated Team", "SLA Guarantee", "Feature Development", "Infrastructure Management", "Disaster Recovery"],
  },
];

export default function SupportPage() {
  return (
    <ServicePage
      theme="support"
      name="Website and app support"
      path="/services/support"
      heroTitle="We stay after launch day"
      heroSubtitle="Reliable IT support and maintenance services ensuring your applications run smoothly. We handle the tech so you can focus on your business."
      featuresTitle="Support services"
      featuresSubtitle="Comprehensive support to keep your applications running smoothly."
      features={features}
      techTitle="Support tools"
      techStack={techStack}
      pricingTitle="Support plans"
      pricingSubtitle="Transparent pricing for reliable ongoing support."
      pricing={pricing}
      ctaTitle="Need support?"
      ctaSubtitle="Message us anytime. We reply within 1 working day."
    />
  );
}
