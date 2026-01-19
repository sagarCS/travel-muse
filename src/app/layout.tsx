import type { Metadata } from 'next';
import { Outfit, Playfair_Display, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TravelMuse | AI-Powered Personalized Travel Discovery',
  description: 'Discover your perfect journey with AI-powered personalized travel recommendations. Explore destinations, curated guides, and bespoke itineraries tailored just for you.',
  keywords: ['travel', 'AI travel', 'personalized travel', 'destinations', 'travel guides', 'itineraries'],
  openGraph: {
    title: 'TravelMuse | AI-Powered Personalized Travel Discovery',
    description: 'Discover your perfect journey with AI-powered personalized travel recommendations.',
    type: 'website',
    locale: 'en_US',
    siteName: 'TravelMuse',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-sand-50 text-sand-950">
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
