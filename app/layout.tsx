import "./globals.css";
import { ReactNode } from "react";
import type { Metadata } from "next";
import { Syne } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const syne = Syne({
  subsets: ["latin"],
  display: "block",
  weight: ["400", "500", "600", "700", "800"],
});

// Set NEXT_PUBLIC_SITE_URL to the deployed domain (e.g. https://yourname.dev) so that
// social share previews resolve absolute URLs. Falls back to the live site.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://logavasu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Logavasu A — Backend Developer",
  description:
    "Backend developer building REST APIs and database-driven applications with C#/.NET, Java/Spring Boot, Node.js, PostgreSQL and MongoDB.",
  generator: "Next.js",
  applicationName: "Logavasu A",
  keywords: [
    "backend developer",
    "C#",
    ".NET",
    "ASP.NET Core",
    "Entity Framework Core",
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "MySQL",
    "REST API",
    "portfolio",
    "Logavasu A",
  ],
  colorScheme: "dark",
  openGraph: {
    title: "Logavasu A — Backend Developer",
    description:
      "RESTful APIs, authentication, Entity Framework Core, and PostgreSQL-backed systems.",
    siteName: "Logavasu A Portfolio",
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Logavasu A — Backend Developer",
    description:
      "RESTful APIs, authentication, Entity Framework Core, and PostgreSQL-backed systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body
        className={`${syne.className} scroll-smooth scrollbar-thin scrollbar-track-[#0E1016] scrollbar-thumb-[#8a5a1f]`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
