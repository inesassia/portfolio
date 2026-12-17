import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { identite } from "@/data/profil";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

const titre = `${identite.prenom} ${identite.nom} · ${identite.titre}`;

export const metadata: Metadata = {
  // Adresse de référence : sert à construire les liens absolus des aperçus de partage.
  metadataBase: new URL("https://ines-hounkponou.vercel.app"),
  title: titre,
  description: identite.accroche,
  alternates: { canonical: "/" },
  openGraph: {
    title: titre,
    description: identite.accroche,
    url: "/",
    siteName: `${identite.prenom} ${identite.nom}`,
    locale: "fr_FR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: titre, description: identite.accroche },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${geistSans.variable} ${serif.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
