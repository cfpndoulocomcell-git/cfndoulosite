import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CFP Ndoulo - Centre de Formation Professionnelle de Ndoulo",
  description:
    "Établissement public de référence créé en 2011 sous la tutelle du MEFPT. Formez-vous aux métiers porteurs : Coiffure, Restauration, Habillement, Agri-Élevage et Électricité.",
  icons: {
    icon: "https://res.cloudinary.com/rxgwklvv/image/upload/v1797117356/PROFIL_TIKTOK.png",
    apple: "https://res.cloudinary.com/rxgwklvv/image/upload/v1797117356/PROFIL_TIKTOK.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} antialiased`}
      >
        {children}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
