import { Metadata } from "next";
import ServicePage from "@/components/ServicePage";
import { metadata as pageMetadata } from "./metadata";

export const metadata: Metadata = pageMetadata;

const features = [
  { title: "Native iOS & Android", desc: "High-performance native applications built with Swift and Kotlin for optimal user experience." },
  { title: "Apple ecosystem", desc: "Apps optimized for iPhone, iPad, and Mac with App Store submission support." },
  { title: "Google ecosystem", desc: "Android apps across phones, tablets, and Wear OS with Play Store deployment." },
  { title: "Cross-platform", desc: "React Native and Flutter solutions for faster time-to-market across platforms." },
  { title: "Security first", desc: "End-to-end encryption, biometric auth, and secure data storage in all mobile apps." },
  { title: "Performance monitoring", desc: "Real-time crash reporting, analytics, and performance optimization tools." },
];

const techStack = [
  "React Native", "Flutter", "Swift", "Kotlin", "Firebase",
  "Node.js", "GraphQL", "REST APIs", "Redux", "Tailwind CSS"
];

export default function MobileAppsPage() {
  return (
    <ServicePage
      theme="mobile"
      name="Mobile app development"
      path="/services/mobile-apps"
      heroTitle="Mobile apps people enjoy using"
      heroSubtitle="Native and cross-platform mobile applications for iOS and Android that users love. From concept to app store launch, we deliver excellence."
      featuresTitle="Mobile solutions"
      featuresSubtitle="Beautiful, performant mobile apps for both major platforms."
      features={features}
      techTitle="Mobile tech stack"
      techStack={techStack}
      pricingTitle="App packages"
      pricingSubtitle="Fixed prices, agreed before we start."
      pricing="app"
      ctaTitle="Ready to build your app?"
      ctaSubtitle="Let's turn your mobile app idea into reality."
    />
  );
}
