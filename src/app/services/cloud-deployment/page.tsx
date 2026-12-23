import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "AWS / GCP / Azure", desc: "Multi-cloud architecture design and deployment on leading cloud platforms." },
  { title: "CI/CD pipelines", desc: "Automated build, test, and deployment pipelines for rapid release cycles." },
  { title: "Auto-scaling", desc: "Infrastructure that automatically scales to handle traffic spikes without downtime." },
  { title: "Security hardening", desc: "Encryption at rest and in transit, IAM policies, and compliance certifications." },
  { title: "Monitoring & alerting", desc: "Automatic monitoring with CloudWatch, Datadog, and custom alerting thresholds." },
  { title: "Disaster recovery", desc: "Automated backups, multi-region replication, and tested recovery procedures." },
];

const techStack = [
  "AWS", "Google Cloud", "Azure", "Docker", "Kubernetes",
  "Terraform", "GitHub Actions", "Jenkins", "CloudFront", "Lambda"
];

const pricing = [
  {
    name: "Setup & Deploy",
    price: "₹40,000",
    desc: "Cloud infrastructure setup and deployment",
    features: ["Environment Setup", "CI/CD Pipeline", "SSL Configuration", "Basic Monitoring"],
  },
  {
    name: "Managed Hosting",
    price: "₹15,000/mo",
    desc: "Ongoing cloud infrastructure management",
    features: ["Automatic Monitoring", "Auto-scaling", "Daily Backups", "Security Patching", "Monthly Reports"],
    popular: true,
  },
  {
    name: "Enterprise Architecture",
    price: "₹2,00,000+",
    desc: "Custom cloud architecture and migration",
    features: ["Architecture Design", "Migration Planning", "Multi-region Setup", "DR Strategy", "Team Training"],
  },
];

export default function CloudDeploymentPage() {
  return (
    <ServicePage
      theme="cloud"
      name="Cloud and deployment"
      path="/services/cloud-deployment"
      heroTitle="Hosting that stays up as you grow"
      heroSubtitle="Secure, high-availability cloud infrastructure management ensuring your applications remain robust and responsive. We architect for scale from day one."
      featuresTitle="Cloud solutions"
      featuresSubtitle="Enterprise-grade cloud solutions with reliability and performance at their core."
      features={features}
      techTitle="Cloud tech stack"
      techStack={techStack}
      pricingTitle="Cloud pricing"
      pricingSubtitle="Flexible pricing for setup, managed services, and enterprise architecture."
      pricing={pricing}
      ctaTitle="Ready to go cloud-native?"
      ctaSubtitle="Let's architect a cloud solution that grows with your business."
    />
  );
}
