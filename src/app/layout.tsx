import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Farouk Mahmoud - Full Stack & AI Developer",
  description: "Full Stack and AI Developer specializing in intelligent, scalable software systems. Building web applications, AI-powered systems, IoT integrations, and automation tools.",
  keywords: ["Full Stack Developer", "AI Developer", "Mechatronics Engineer", "Web Development", "Machine Learning", "IoT", "Automation", "React", "Next.js", "Python"],
  authors: [{ name: "Farouk Mahmoud" }],
  creator: "Farouk Mahmoud",
  publisher: "Farouk Mahmoud",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://faroukmahmoud.vercel.app",
    title: "Farouk Mahmoud - Full Stack & AI Developer",
    description: "Full Stack and AI Developer specializing in intelligent, scalable software systems.",
    siteName: "Farouk Mahmoud Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Farouk Mahmoud - Full Stack & AI Developer",
    description: "Full Stack and AI Developer specializing in intelligent, scalable software systems.",
    creator: "@faroukmahmoud",
  },
  alternates: {
    canonical: "https://faroukmahmoud.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <Navbar />
        <div className="pt-16">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
