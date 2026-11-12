import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/siteData";

export const metadata = {
  title: "Privacy Policy | The Maritini Lounge & Garden Restaurant",
  description:
    "How The Maritini Lounge & Garden Restaurant collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#1A1C22] text-[#F5F5F0]">
      <Navbar />

      <main className="max-w-4xl mx-auto pt-36 pb-24 px-6 lg:px-12 text-left">
        {/* Back Navigation */}
        <Link
          href="/"
          className="text-[11px] uppercase tracking-[0.25em] text-[#A7A9AD] hover:text-[#D9823B] transition-colors font-medium inline-block mb-8"
        >
          ← BACK TO THE LOUNGE
        </Link>

        {/* Header */}
        <span className="text-[11px] uppercase tracking-[0.25em] text-[#D9823B] font-medium block mb-3">
          LEGAL & DATA PROTECTION
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#F5F5F0] leading-tight mb-4">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#A7A9AD] uppercase tracking-widest mb-12 border-b border-white/10 pb-8">
          Effective Date: November 2026 · Bungoma, Kenya
        </p>

        {/* Policy Body */}
        <div className="space-y-10 text-sm text-[#A7A9AD] leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              1. Who We Are
            </h2>
            <p>
              <strong className="text-[#F5F5F0] font-medium">
                The Maritini Lounge & Garden Restaurant
              </strong>{" "}
              (&ldquo;Maritini&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;), located in Bungoma Town, Bungoma County, Kenya,
              is the data controller responsible for personal information
              collected through our website and reservation channels. We operate
              in accordance with the{" "}
              <strong className="text-[#F5F5F0] font-medium">
                Kenya Data Protection Act, 2019
              </strong>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              2. Information We Collect
            </h2>
            <p>
              We only collect personal details that you voluntarily provide when
              making an accommodation booking, table reservation, or private
              event enquiry:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F5F0] font-medium">
                  Contact Information:
                </strong>{" "}
                Your full name, phone/WhatsApp number, and optional email
                address.
              </li>
              <li>
                <strong className="text-[#F5F5F0] font-medium">
                  Reservation Details:
                </strong>{" "}
                Check-in/check-out dates, arrival times, party size, room or
                seating area preferences, event type, and special requests
                (such as dietary notes or celebration arrangements).
              </li>
              <li>
                <strong className="text-[#F5F5F0] font-medium">
                  Technical & Embedded Media Data:
                </strong>{" "}
                Basic device and browser metadata generated when loading our
                website or interacting with embedded third-party services such
                as Google Maps and Instagram.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              3. How We Use Your Information
            </h2>
            <p>
              Under Section 30 of the Kenya Data Protection Act, we process your
              data strictly on the basis of your consent and to fulfill your
              booking contract:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                To confirm, manage, and fulfill room stays, dining
                reservations, and private event bookings.
              </li>
              <li>
                To communicate with you directly via phone or WhatsApp regarding
                your reservation status or arrival logistics.
              </li>
              <li>
                To send occasional updates on weekend live Rhumba nights,
                brunches, or special events, only where you have provided your
                email or opted in.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              4. Third-Party Services & Data Sharing
            </h2>
            <p>
              We do not sell, rent, or trade your personal data. However,
              certain website features rely on trusted third-party platforms:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-[#F5F5F0] font-medium">
                  WhatsApp (Meta Platforms):
                </strong>{" "}
                Submitting our online reservation form compiles your booking
                details into a direct message sent to our official reception
                line ({siteConfig.whatsapp}). Your communication on WhatsApp is
                governed by WhatsApp&apos;s end-to-end encryption and privacy
                terms.
              </li>
              <li>
                <strong className="text-[#F5F5F0] font-medium">
                  Google Maps:
                </strong>{" "}
                Our footer embeds an interactive Google Map to help you locate
                our venue in Bungoma, which may set functional cookies subject
                to Google&apos;s Privacy Policy.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              5. Data Storage, Security & Retention
            </h2>
            <p>
              Our online booking form transfers your reservation directly to
              WhatsApp rather than storing unencrypted guest databases on public
              web servers. Reservation logs kept by our reception and
              hospitality team are restricted to authorized personnel and
              retained only as long as necessary to complete your stay, event,
              or statutory accounting obligations.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              6. Your Rights Under Kenyan Law
            </h2>
            <p>
              As a data subject under the Kenya Data Protection Act, 2019, you
              have the right to:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Be informed of how your personal data is collected and used.
              </li>
              <li>Request access to the personal data we hold about you.</li>
              <li>
                Request correction of inaccurate details or deletion of your
                personal records.
              </li>
              <li>
                Withdraw consent for promotional messages at any time.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-[#F5F5F0]">
              7. Contact Us
            </h2>
            <p>
              To exercise your data rights or ask questions about this policy,
              reach out to our management team in Bungoma:
            </p>
            <div className="bg-[#24272E] border border-white/10 rounded-2xl p-6 text-xs space-y-2 mt-4">
              <p className="text-[#F5F5F0] font-medium">
                {siteConfig.name}
              </p>
              <p>{siteConfig.location}</p>
              <p>Phone / WhatsApp: {siteConfig.whatsapp}</p>
              {siteConfig.email && <p>Email: {siteConfig.email}</p>}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}