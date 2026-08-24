import type { Metadata } from "next";
import { fraunces, ibmPlexMono, publicSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roland Uchenna Oodo - Software Engineer",
  description:
    "Roland Uchenna Oodo - software engineer building production systems: API architecture, databases, payments, AI features, and the infrastructure they run on.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${publicSans.variable} ${ibmPlexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
