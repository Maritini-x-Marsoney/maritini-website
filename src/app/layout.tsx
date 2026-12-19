import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const SITE_URL = "https://www.maritini.co.ke";
const SITE_NAME = "The Maritini Lounge & Garden Restaurant";
const DESCRIPTION =
  "Live Rhumba every weekend, nyama choma, Kenyan favourites, signature cocktails, an open-air garden and rooms in Bungoma. Book a table at The Maritini.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Bungoma`,
    template: `%s | The Maritini, Bungoma`, // other pages: "Menu | The Maritini, Bungoma"
  },
  description: DESCRIPTION,
  applicationName: "The Maritini",
  keywords: [
    "restaurant Bungoma",
    "lounge Bungoma",
    "live Rhumba Bungoma",
    "nyama choma Bungoma",
    "bar Bungoma",
    "garden restaurant Bungoma",
    "rooms Bungoma",
    "Maritini",
  ],
  category: "restaurant",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "/",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Bungoma`,
    description: DESCRIPTION,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The Maritini, Home of Rhumba in Bungoma" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Bungoma`,
    description: DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
};

/* Restaurant details for Google (structured data).
   Keep these identical to the Google Business Profile, Instagram and Facebook. */
const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: SITE_NAME,
  alternateName: ["The Maritini", "Maritini Lounge"],
  url: SITE_URL,
  image: [`${SITE_URL}/og-image.jpg`],
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  description: DESCRIPTION,
  telephone: "+254740129040",
  priceRange: "KSh 100 – KSh 2,000",
  servesCuisine: ["Kenyan", "Nyama Choma", "Indian", "Pizza", "Continental"],
  acceptsReservations: true,
  hasMenu: `${SITE_URL}/menu`,
  paymentAccepted: "Cash, M-Pesa, Credit Card, Debit Card",
  currenciesAccepted: "KES",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Life Care Hospital Road, off the dual carriageway at G4S",
    addressLocality: "Bungoma",
    addressRegion: "Bungoma County",
    addressCountry: "KE",
  },
  hasMap: "https://www.google.com/maps?q=The+Maritini+Lounge+and+Garden+Restaurant+Bungoma",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "08:00",
      closes: "22:00", // TODO: confirm the bar's actual closing time ("late") and update
    },
  ],
  sameAs: [
    "https://www.instagram.com/maritini_lounge",
    "https://www.facebook.com/share/1ANmqd75kk/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#0A0A0A] text-[#F5F5F0] antialiased selection:bg-[#D9823B] selection:text-[#0A0A0A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}