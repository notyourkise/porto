import type { Metadata } from "next";
import { site } from "@/content/profile";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  description: "Backend & Infrastructure Engineer portfolio.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/id/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
