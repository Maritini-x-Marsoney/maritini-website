import type { Metadata } from "next";

// Keeps the staff portal out of Google and other search engines
export const metadata: Metadata = {
  title: { absolute: "Staff Portal · Maritini" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}