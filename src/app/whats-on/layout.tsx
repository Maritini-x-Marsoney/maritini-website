import type { Metadata } from "next";

// Page title and share preview for /whats-on
// (the page itself is a client component, so its metadata lives here)
export const metadata: Metadata = {
  title: "What's On: Live Rhumba, Specials & Events",
  description:
    "This week at The Maritini, Bungoma: Sound Afrique Band live every Friday and Saturday, weekend specials, family Sundays, open mic and big-screen football.",
  alternates: { canonical: "/whats-on" },
  openGraph: {
    url: "/whats-on",
    title: "What's On at The Maritini, Bungoma",
    description: "Live Rhumba, weekend specials, family Sundays and match days. See this week's programme.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "The Maritini, Home of Rhumba in Bungoma" }],
  },
};

export default function WhatsOnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}