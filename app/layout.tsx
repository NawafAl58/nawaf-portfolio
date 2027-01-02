import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import GlobalSpotlight from "../components/GlobalSpotlight";
import { CONTACT_LINKS } from "../data/siteContent";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const baseUrl = "https://nawafalnazawi.me";
const sameAs = [
  CONTACT_LINKS.github,
  CONTACT_LINKS.linkedin,
  "https://arabobd.com",
  "https://volttech.online",
  "https://L3eeb.rmz.gg",
].filter((url) => url.startsWith("https://"));

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Nawaf Ahmed Mohammed Alnazawi | نواف أحمد محمد النزاوي",
  description:
    "Nawaf Ahmed Mohammed Alnazawi (نواف أحمد محمد النزاوي) — IT and cybersecurity student, web developer, PC hardware specialist, and automotive technology enthusiast in Jeddah, Saudi Arabia.",
  keywords: [
    "Nawaf Ahmed Mohammed Alnazawi",
    "Nawaf Ahmed Alnazawi",
    "Nawaf Alnazawi",
    "نواف أحمد محمد النزاوي",
    "نواف أحمد النزاوي",
    "نواف النزاوي",
    "web developer",
    "cybersecurity student",
    "PC hardware",
    "Jeddah",
  ],
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    title: "Nawaf Ahmed Mohammed Alnazawi | نواف أحمد محمد النزاوي",
    description:
      "Portfolio of Nawaf Ahmed Mohammed Alnazawi — web development, automation, PC hardware, and automotive diagnostics.",
    url: baseUrl,
    siteName: "nawafalnazawi.me",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Nawaf Ahmed Mohammed Alnazawi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nawaf Ahmed Mohammed Alnazawi | نواف أحمد محمد النزاوي",
    description:
      "Portfolio of Nawaf Ahmed Mohammed Alnazawi — web development, automation, PC hardware, and automotive diagnostics.",
    images: ["/opengraph-image"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Nawaf Ahmed Mohammed Alnazawi",
  alternateName: [
    "Nawaf Ahmed Alnazawi",
    "Nawaf Alnazawi",
    "نواف أحمد النزاوي",
    "نواف النزاوي",
  ],
  url: baseUrl,
  jobTitle: "IT & Cybersecurity Student, Web Developer & PC Hardware Specialist",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Prince Abdulrahman bin Musaed University",
  },
  homeLocation: {
    "@type": "Place",
    name: "Jeddah, Saudi Arabia",
  },
  sameAs,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${inter.variable} ${arabic.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <GlobalSpotlight />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
