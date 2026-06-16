import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/app/lib/translations";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SpaceCatWeb - Desarrollo Web Profesional",
  description: "SpaceCatWeb crea sitios web de alto rendimiento, tiendas online y estrategias SEO que hacen crecer tu negocio. Desde $400.",
  keywords: ["desarrollo web", "diseño web", "e-commerce", "SEO", "marketing digital", "SpaceCatWeb"],
  authors: [{ name: "SpaceCatWeb" }],
  openGraph: {
    title: "SpaceCatWeb - Desarrollo Web Profesional",
    description: "Transformamos tus ideas en poderosas soluciones digitales.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
