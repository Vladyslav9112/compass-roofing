import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://compass-roofing.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Compass Roofing | Roofing Contractor Ontario — Toronto, Brampton, Mississauga",
    template: "%s | Compass Roofing Ontario",
  },
  description:
    "Compass Roofing — trusted roofing contractor serving Toronto, Brampton, Mississauga, Markham, Vaughan & all Ontario. Roof installation, repair, flat roof, metal roofing, skylights. Fully insured. Free estimates.",
  keywords: [
    "roofing contractor Ontario",
    "roof installation Toronto",
    "roof repair Brampton",
    "flat roof Mississauga",
    "metal roofing Ontario",
    "asphalt shingles Toronto",
    "emergency roof repair Ontario",
    "skylight installation Ontario",
    "insurance roofing Ontario",
    "roofing company near me Ontario",
    "roof replacement Markham",
    "Galvalume metal roof Ontario",
    "residential roofing Toronto",
    "commercial roofing Ontario",
  ],
  authors: [{ name: "Compass Roofing", url: SITE_URL }],
  creator: "Compass Roofing",
  publisher: "Compass Roofing",
  category: "Construction & Roofing",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Compass Roofing | Roofing Contractor Ontario",
    description:
      "Trusted roofing contractor in Ontario. Roof installation, repair, flat roof, metal roofing & skylights. Serving Toronto, Brampton, Mississauga and all Ontario. Free estimates.",
    url: SITE_URL,
    siteName: "Compass Roofing",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Compass Roofing — Professional Roofing Services Ontario",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Compass Roofing | Roofing Contractor Ontario",
    description:
      "Trusted roofing contractor in Ontario. Roof installation, repair, flat roof, metal roofing & skylights. Free estimates.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    // google: "YOUR_GOOGLE_SEARCH_CONSOLE_VERIFICATION_CODE",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#business`,
      name: "Compass Roofing",
      url: SITE_URL,
      telephone: ["+15196365844", "+12269847796"],
      email: "Infcompassroofing@gmail.com",
      logo: `${SITE_URL}/logo.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description:
        "Professional roofing contractor serving Ontario. Roof installation, repair, flat roof, metal roofing, skylights and insurance claims assistance.",
      address: {
        "@type": "PostalAddress",
        addressRegion: "ON",
        addressCountry: "CA",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 43.6532,
        longitude: -79.3832,
      },
      areaServed: [
        "Toronto",
        "Brampton",
        "Mississauga",
        "Markham",
        "Vaughan",
        "Richmond Hill",
        "Oshawa",
        "Whitby",
        "Ajax",
        "Pickering",
        "Burlington",
        "London",
        "Kitchener",
        "Waterloo",
        "Cambridge",
        "Guelph",
        "Hamilton",
        "Brantford",
        "Oakville",
        "Barrie",
      ],
      sameAs: ["https://www.facebook.com/compassroofing.ontario/"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      ],
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Compass Roofing",
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does a new roof cost in Ontario?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The cost of a new roof in Ontario typically ranges from $5,000 to $20,000+ depending on the size, materials, and complexity. Asphalt shingles are the most affordable, while metal roofing costs more but lasts 2–3× longer. Contact us for a free estimate.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer emergency roof repair?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Compass Roofing provides 24/7 emergency roof repair across Ontario. Call us at 519 636 5844 any time — we respond fast to storm damage, leaks, and structural issues.",
          },
        },
        {
          "@type": "Question",
          name: "Do you work with insurance companies?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. We work directly with your insurance provider from damage assessment to full restoration. Our team prepares detailed reports and communicates with adjusters on your behalf.",
          },
        },
        {
          "@type": "Question",
          name: "What areas do you serve in Ontario?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We serve the entire Ontario province including Toronto, Brampton, Mississauga, Markham, Vaughan, Richmond Hill, Hamilton, London, Kitchener-Waterloo, Guelph, Barrie, Oshawa and surrounding areas.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a roof replacement take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most residential roof replacements are completed in 1–2 days. Larger or more complex projects may take 3–5 days. We work efficiently to minimize disruption to your daily life.",
          },
        },
        {
          "@type": "Question",
          name: "What roofing materials do you install?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We install asphalt shingles, standing seam metal, Galvalume metal tile, flat roof systems (TPO, EPDM, Torch Down), skylights, and provide custom metalwork solutions.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`}>
      <head>
        <link rel="canonical" href={SITE_URL} />
        <meta name="geo.region" content="CA-ON" />
        <meta name="geo.placename" content="Ontario, Canada" />
      </head>
      <body className="bg-[#0B0B0C] text-white antialiased">
        {children}
        <Script
          id="json-ld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
