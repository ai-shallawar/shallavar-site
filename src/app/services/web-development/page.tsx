import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "Custom web applications", desc: "Tailored web apps built from the ground up to match your exact business requirements and workflows." },
  { title: "Performance optimized", desc: "Lightning-fast load times with optimized code splitting, lazy loading, and CDN integration." },
  { title: "Responsive design", desc: "Pixel-perfect experiences across all devices — desktop, tablet, and mobile screens." },
  { title: "Security first", desc: "Enterprise-grade security with HTTPS, CSRF protection, input sanitization, and data encryption." },
  { title: "SEO-ready architecture", desc: "Built-in SEO best practices including semantic HTML, meta tags, sitemaps, and Core Web Vitals optimization." },
  { title: "CMS integration", desc: "Headless CMS and content management solutions that empower your team to manage content effortlessly." },
];

const techStack = [
  "Next.js", "React", "TypeScript", "Node.js", "PostgreSQL",
  "MongoDB", "Tailwind CSS", "GraphQL", "Redis", "Docker"
];

export default function WebDevelopmentPage() {
  return (
    <ServicePage
      theme="web"
      name="Website development"
      path="/services/web-development"
      heroTitle="Websites that bring you customers"
      heroSubtitle="From stunning landing pages to complex web applications, we build digital experiences that drive growth and delight users. Our modern tech stack ensures performance, security, and scalability for businesses of all sizes."
      featuresTitle="What we deliver"
      featuresSubtitle="Comprehensive web development services tailored to your business needs."
      features={features}
      techTitle="Our tech stack"
      techStack={techStack}
      pricingTitle="Website packages"
      pricingSubtitle="Fixed prices, agreed before we start."
      pricing="web"
      ctaTitle="Ready to build something amazing?"
      ctaSubtitle="Let's discuss your project requirements and create a solution that exceeds expectations."
    />
  );
}
