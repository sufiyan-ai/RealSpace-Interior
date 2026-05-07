import type { Metadata } from "next";
import { EB_Garamond, Lora, Outfit, Archivo, Playfair_Display } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
  style: ["normal", "italic"],
  weight: ["400", "500", "600", "700", "800"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  style: ["normal", "italic"],
});

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: "900",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "RealSpace Interiors — Premium Spaces",
  description:
    "Modern luxury interiors, custom designed for your lifestyle. From concept to creation, we handle everything.",
  icons: {
    icon: [{ url: "/favicon.ico?v=3" }],
    apple: [{ url: "/favicon.ico?v=3" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* STIX Two Text — loaded via standard link */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=STIX+Two+Text:ital,wght@0,400..700;1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${garamond.variable} ${lora.variable} ${outfit.variable} ${archivo.variable} ${playfair.variable} font-sans antialiased bg-white text-gray-900 cursor-none`}
      >
        <CustomCursor />
        {children}
        {/* Simple Anchor Scroll Fix */}
        <script dangerouslySetInnerHTML={{ __html: `
          document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
              }
            });
          });
        `}} />
      </body>
    </html>
  );
}
