import type { Metadata } from "next";
import { Geist, Geist_Mono, Host_Grotesk } from "next/font/google";
import { CourseShell } from "@/components/CourseShell";
import { getCourseTree } from "@/lib/course";
import "./globals.css";

const displayFont = Host_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-display",
});

const bodyFont = Geist({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

const monoFont = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Agent Skills",
  description: "Praktisk fagmodul i flyttbare agentferdigheter, Proof Agent og Data Forge.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sectionsByLocale = {
    no: getCourseTree("no"),
    en: getCourseTree("en"),
  };

  return (
    <html
      lang="nb"
      className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}
    >
      <body>
        <CourseShell sectionsByLocale={sectionsByLocale}>{children}</CourseShell>
      </body>
    </html>
  );
}
