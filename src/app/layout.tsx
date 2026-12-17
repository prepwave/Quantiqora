import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quantiqora.push9338.workers.dev"),
  title: {
    default: "Quantiqora | Your Complete Exam Preparation Hub",
    template: "%s | Quantiqora",
  },
  description:
    "AKTU Previous Year Question Papers (PYQs), Quantum series solutions, unit-wise notes, syllabus, assignments, and solution videos — all in one place.",
  keywords: [
    "Quantiqora",
    "AKTU PYQ",
    "AKTU Question Papers",
    "AKTU Quantum PDF",
    "AKTU Notes",
    "B.Tech Study Material",
    "Important Questions AKTU",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://quantiqora.push9338.workers.dev",
    siteName: "Quantiqora",
    title: "Quantiqora | Your Complete Exam Preparation Hub",
    description:
      "Free AKTU PYQs, Quantum solutions, handwritten & typed notes, important questions, and syllabus organized semester-wise.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 675,
        alt: "Quantiqora | Your Complete Exam Preparation Hub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantiqora | Your Complete Exam Preparation Hub",
    description:
      "AKTU PYQs, Quantum solutions, notes, and exam prep resources in one place.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem("color-scheme");if(s==="dark"||s==="light"){document.querySelector('meta[name="color-scheme"]').content=s;}}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieBanner />
      </body>
    </html>
  );
}
