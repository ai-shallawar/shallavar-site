import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { DESIGN_FIRST } from "@/lib/site";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "User research", desc: "Deep understanding of your target audience through interviews, surveys, and competitive analysis." },
  { title: "Visual design", desc: "Stunning interfaces with consistent design systems, typography, color theory, and brand alignment." },
  { title: "Usability testing", desc: "Real user testing sessions to identify friction points and optimize conversion flows." },
  { title: "Design systems", desc: "Scalable component libraries and style guides that ensure consistency across all touchpoints." },
  { title: "UX strategy", desc: "Data-driven design decisions aligned with business goals and user needs." },
  { title: "Brand identity", desc: "Cohesive visual identity that resonates with your audience and strengthens brand recognition." },
];

const techStack = [
  "Figma", "Adobe XD", "Sketch", "Principle", "Framer",
  "InVision", "Miro", "Webflow", "Tailwind CSS", "Storybook"
];

const pricing = [
  DESIGN_FIRST,
  {
    name: "Design Audit",
    price: "₹35,000",
    desc: "Expert review of existing UI/UX",
    features: ["UI Component Audit", "Usability Review", "Competitor Analysis", "Recommendations Report"],
  },
  {
    name: "UI/UX Design",
    price: "₹60,000",
    desc: "Complete design for one screen flow",
    features: ["User Research", "Wireframes", "High-Fidelity Mockups", "Interactive Prototype", "Design Specs"],
    popular: true,
  },
  {
    name: "Full Design System",
    price: "₹1,50,000+",
    desc: "End-to-end design system & components",
    features: ["Research & Strategy", "Component Library", "Design Tokens", "Documentation", "Developer Handoff"],
  },
];

export default function UIUXDesignPage() {
  return (
    <ServicePage
      theme="design"
      name="UI/UX design"
      path="/services/ui-ux-design"
      heroTitle="Design that makes the next step obvious"
      heroSubtitle="We create intuitive, beautiful interfaces rooted in deep user research. Every pixel is intentional — designed to convert visitors into loyal customers."
      featuresTitle="Design process"
      featuresSubtitle="A systematic approach to creating exceptional user experiences."
      features={features}
      techTitle="Design stack"
      techStack={techStack}
      pricingTitle="Design pricing"
      pricingSubtitle="Transparent pricing for world-class design services."
      pricing={pricing}
      ctaTitle="Let's design something beautiful"
      ctaSubtitle="Share your vision and we'll craft an experience that users will remember."
    />
  );
}
