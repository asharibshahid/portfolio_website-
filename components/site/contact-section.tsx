import { siteContent } from "@/content/site-content";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "./contact-form";
import { MagneticButton } from "./magnetic-button";
import { PremiumCapsuleButton } from "./premium-capsule-button";
import { Reveal } from "./reveal";
import { SectionShell } from "./section-shell";

export function ContactSection() {
  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Tell me what is breaking scale."
      description="If there is a real bottleneck, weak workflow, or AI system you want built properly, send the brief. Keep it concise."
      className="pb-24"
    >
      <Reveal>
        <div className="glass-panel luxury-border grid gap-8 rounded-[2rem] border border-accent/12 p-7 sm:p-10 xl:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <Badge variant="glow">High-intent inquiries only</Badge>
            <div className="space-y-4">
              <h3 className="text-balance max-w-2xl font-display text-4xl leading-[1.03] tracking-[-0.03em] text-foreground sm:text-5xl">
                Premium execution for founders who need serious systems.
              </h3>
              <p className="max-w-xl text-base leading-8 text-foreground/82 sm:text-lg">
                {siteContent.contact.qualification}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <MagneticButton>
                <PremiumCapsuleButton
                  href={siteContent.contact.whatsappHref}
                  icon="message"
                  rel="noreferrer"
                  target="_blank"
                  variant="gold"
                >
                  Start on WhatsApp
                </PremiumCapsuleButton>
              </MagneticButton>
              <MagneticButton>
                <PremiumCapsuleButton
                  href={`mailto:${siteContent.contact.email}`}
                  icon="mail"
                  variant="white"
                >
                  Email directly
                </PremiumCapsuleButton>
              </MagneticButton>
            </div>

            <div className="luxury-divider pt-5 text-sm leading-8 text-muted">
              <p>{siteContent.contact.whatsappNumber}</p>
              <p>{siteContent.contact.email}</p>
              <p>{siteContent.contact.responseWindow}</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </Reveal>
    </SectionShell>
  );
}
