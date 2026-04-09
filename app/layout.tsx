import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas-neue",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JERAFIT | Premium Gym & Fitness Center",
  description:
    "Transform your body at JERAFIT. World-class trainers, cutting-edge equipment, and programs designed to push your limits. Join the movement today.",
  keywords: [
    "gym",
    "fitness",
    "personal training",
    "workout",
    "HIIT",
    "strength training",
    "yoga",
    "boxing",
  ],
  openGraph: {
    title: "JERAFIT | Premium Gym & Fitness Center",
    description:
      "Transform your body at JERAFIT. World-class trainers, cutting-edge equipment, and programs designed to push your limits.",
    siteName: "JERAFIT",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JERAFIT | Premium Gym & Fitness Center",
    description:
      "Transform your body at JERAFIT. World-class trainers and cutting-edge equipment.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💪</text></svg>" />
        <meta name="theme-color" content="#0A0A0A" />
      </head>
      <body className="bg-dark text-white font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
