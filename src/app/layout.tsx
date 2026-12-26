import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieBanner } from "@/components/CookieBanner";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/site";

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
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Quantiqora | AKTU PYQs, Notes, Quantum & Exam Preparation Hub",
    template: "%s | Quantiqora",
  },
  description:
    "Free AKTU B.Tech PYQs, Quantum series solutions, unit-wise handwritten & typed notes, syllabus, and important questions — organized semester-wise.",
  keywords: [
    "Quantiqora",
    "quantiqora.in",
    "AKTU PYQ",
    "AKTU Question Papers",
    "AKTU Previous Year Question Papers",
    "AKTU Quantum PDF",
    "AKTU Notes",
    "AKTU Syllabus PDF",
    "AKTU B.Tech Study Material",
    "AKTU Important Questions",
    "AKTU Solved Papers",
    "AKTU 1st Year Notes",
    "AKTU CSE IT ECE ME Notes",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "QAMH9qhQUJgA7GXqRMDvBfUmp2H8qk9wjCbUZVF5pIY",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Quantiqora",
    title: "Quantiqora | AKTU PYQs, Notes, Quantum & Exam Preparation Hub",
    description:
      "Free AKTU PYQs, Quantum solutions, handwritten & typed notes, important questions, and syllabus organized semester-wise and branch-wise.",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quantiqora | AKTU PYQs, Notes, Quantum & Exam Preparation Hub",
    description:
      "AKTU PYQs, Quantum solutions, unit-wise notes, and exam prep resources in one place.",
    images: [DEFAULT_OG_IMAGE.url],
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
