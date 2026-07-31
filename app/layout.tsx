import type { Metadata } from "next";
import { Dancing_Script, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Te Quero Presentes | Presentes especiais em Aracaju",
  description:
    "Cestas, flores, personalizados, acessórios e presentes para surpreender em qualquer ocasião. Atendimento em toda Aracaju.",
  keywords: [
    "presentes em Aracaju",
    "cestas personalizadas Aracaju",
    "flores em Aracaju",
    "presentes Barra dos Coqueiros",
    "Te Quero Presentes",
  ],
  icons: {
    icon: "/icon.svg",
    apple: "/apple-icon.svg",
  },
  openGraph: {
    title: "Te Quero Presentes | Presentes especiais em Aracaju",
    description:
      "Cestas, flores, personalizados e acessórios para surpreender pessoas especiais.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${dmSans.variable} ${playfair.variable} ${dancingScript.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "Te Quero Presentes",
              telephone: "+55 79 99632-8952",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Av. Oceânica, sala 557",
                addressLocality: "Barra dos Coqueiros",
                addressRegion: "SE",
                addressCountry: "BR",
              },
              sameAs: ["https://www.instagram.com/tequeropresentes_/"],
              openingHours: "Mo-Sa 08:00-17:50",
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
