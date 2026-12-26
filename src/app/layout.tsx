import type { Metadata, Viewport } from 'next';
import { Archivo, Martian_Mono } from 'next/font/google';
import { JsonLd } from '@/components/Blocks';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { SmoothScroll } from '@/components/Motion';
import { COMPANY, SITE_URL } from '@/lib/site';
import 'lenis/dist/lenis.css';
import './globals.css';

// Two self-hosted variable fonts. Archivo's width axis supplies the display voice.
const sans = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-sans', display: 'swap' });
const mono = Martian_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap', preload: false });

const DESCRIPTION =
  'Tusk Innovations designs electronics and embedded systems, and deploys teams of AI agents that run sales and operations for growing businesses. Based in Thiruvananthapuram, Kerala.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Tusk Innovations — Hardware engineering & AI agents',
    template: '%s — Tusk Innovations',
  },
  description: DESCRIPTION,
  applicationName: 'Tusk Innovations',
  authors: [{ name: COMPANY.displayLegal }],
  alternates: { canonical: '/' },
  verification: { google: 'google7a389c822d4abb67' },
  openGraph: {
    type: 'website',
    siteName: 'Tusk Innovations',
    locale: 'en_IN',
    url: '/',
    title: 'Tusk Innovations — Hardware engineering & AI agents',
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0b0b0b',
};

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'TUSK Innovations',
  legalName: COMPANY.legalName,
  alternateName: ['Tusk Innovations', 'TUSK Innovations Global', 'TUSK Innovations Global Pvt Ltd'],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/brand/tusk-logo.jpg`,
  description:
    'TUSK Innovations Global Private Limited is an AI and electronics engineering company based in Thiruvananthapuram, Kerala, India. It designs electronic hardware and embedded systems, and builds AI agent automation for businesses.',
  founder: [
    { '@type': 'Person', name: 'Nijo Ponnachan', jobTitle: 'Founder & CEO' },
    { '@type': 'Person', name: 'Anjai Itty Jacob', jobTitle: 'Co-Founder' },
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '26/378(1), Thekkumoodu, Vanchiyoor P.O.',
    addressLocality: 'Thiruvananthapuram',
    addressRegion: 'Kerala',
    postalCode: '695035',
    addressCountry: 'IN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-62823-53042',
    email: COMPANY.email,
    contactType: 'sales',
    availableLanguage: ['English', 'Malayalam'],
  },
  identifier: { '@type': 'PropertyValue', name: 'Corporate Identification Number (CIN)', value: COMPANY.cin },
  sameAs: [COMPANY.ksumProfile, COMPANY.eakRepo, COMPANY.github],
  knowsAbout: ['PCB design', 'Embedded systems', 'Electronics engineering', 'AI agents', 'Business process automation', 'Electronic design automation'],
};

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Tusk Innovations',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll />
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={organization} />
        <JsonLd data={website} />
      </body>
    </html>
  );
}
