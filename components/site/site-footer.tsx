import { siteContent } from "@/content/site-content";

export function SiteFooter() {
  return (
    <footer className="px-6 pb-10 sm:px-8 lg:px-12">
      <div className="glass-panel luxury-border mx-auto flex max-w-7xl flex-col gap-4 rounded-[1.6rem] border border-white/10 px-6 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {siteContent.displayName} | {siteContent.role}
        </p>
        <p>Built for founders, startups, SaaS teams, agencies, and premium clients.</p>
      </div>
    </footer>
  );
}
