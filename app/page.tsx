import {
  CapabilitiesSection,
  ContactSection,
  HeroSection,
  ProblemsSection,
  ProjectsSection,
  SiteFooter,
  SiteHeader,
  TrustSection,
  ValueStrip,
  WhyWorkSection,
  MotionOrchestrator,
} from "@/components/site";
import { siteContent } from "@/content/site-content";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteContent.displayName,
  jobTitle: siteContent.role,
  description: siteContent.hero.supportingText,
  email: siteContent.contact.email,
  knowsAbout: [
    "AI automation",
    "AI systems architecture",
    "scalable AI products",
    "agentic AI systems",
    "web engineering",
  ],
  sameAs: siteContent.contact.socialLinks
    .map((link) => link.href)
    .filter((href) => href.startsWith("http")),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <MotionOrchestrator>
        <div className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_50%_0%,_rgba(212,175,55,0.08),_transparent_36%)] blur-3xl"
          />
          <SiteHeader />
          <main className="relative">
            <HeroSection />
            <ValueStrip />
            <CapabilitiesSection />
            <ProblemsSection />
            <ProjectsSection />
            <WhyWorkSection />
            <TrustSection />
            <ContactSection />
          </main>
          <SiteFooter />
        </div>
      </MotionOrchestrator>
    </>
  );
}
