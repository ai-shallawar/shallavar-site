import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "Admin panels", desc: "Powerful admin interfaces with role-based access control, user management, and content control." },
  { title: "Data visualization", desc: "Interactive charts, graphs, and real-time data displays for actionable business insights." },
  { title: "CMS solutions", desc: "Custom content management systems that empower your team to manage content effortlessly." },
  { title: "Analytics dashboards", desc: "Track KPIs, user behavior, and business metrics with customizable reporting tools." },
  { title: "ERP integration", desc: "Seamless integration with ERP systems for unified business process management." },
  { title: "Responsive design", desc: "Mobile-friendly dashboards that work beautifully on any device or screen size." },
];

const techStack = [
  "React", "TypeScript", "Tailwind CSS", "Chart.js", "D3.js",
  "Supabase", "PostgreSQL", "Node.js", "Redis", "Docker"
];

const pricing = [
  {
    name: "Basic Dashboard",
    price: "₹60,000",
    desc: "Simple admin dashboard with core features",
    features: ["User Authentication", "Basic Charts", "Data Tables", "Responsive UI"],
  },
  {
    name: "Advanced Dashboard",
    price: "₹1,20,000",
    desc: "Feature-rich dashboard with analytics",
    features: ["Real-time Data", "Advanced Analytics", "Export Tools", "Role Management", "API Integration"],
    popular: true,
  },
  {
    name: "Enterprise Solution",
    price: "₹3,00,000+",
    desc: "Custom enterprise dashboard with full integration",
    features: ["Multi-tenant Architecture", "Custom Integrations", "Advanced Security", "Performance Optimization", "Training & Support"],
  },
];

export default function DashboardsPage() {
  return (
    <ServicePage
      theme="dashboard"
      heroTitle="Data-Driven Dashboards"
      heroSubtitle="Beautiful, intuitive dashboards that transform complex data into actionable insights. Built for performance, designed for clarity."
      featuresTitle="Dashboard features"
      featuresSubtitle="Powerful tools that transform how you interact with data."
      features={features}
      techTitle="Dashboard tech stack"
      techStack={techStack}
      pricingTitle="Dashboard pricing"
      pricingSubtitle="Transparent pricing based on complexity and features."
      pricing={pricing}
      ctaTitle="Let's build your dashboard"
      ctaSubtitle="Transform your data into actionable insights with custom dashboards."
    />
  );
}
