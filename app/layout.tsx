import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/site/motion-provider";
import { siteContent } from "@/content/site-content";

const pageTitle = `${siteContent.displayName} | ${siteContent.role}`;
const pageDescription =
  "Premium web and AI systems engineering for founders who need scalable AI products, custom automation systems, and agentic execution that removes operational bottlenecks.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: [
    "AI automation developer",
    "AI systems architect",
    "scalable AI products",
    "agentic AI engineer",
    "AI solutions for founders",
    "custom automation systems",
    "web and AI product builder",
  ],
  applicationName: siteContent.displayName,
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    type: "website",
    siteName: siteContent.displayName,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
