import type { Metadata } from 'next';
import { Playfair_Display, Cormorant_Garamond, Jost } from 'next/font/google';
import { site } from '@/lib/site';
import AdsTracking from '@/components/analytics/AdsTracking';
import './globals.css';

// Placeholder for the brand's Didone-style wordmark serif — swap in the real
// font once its name is confirmed.
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jost = Jost({
  subsets: ['latin'],
  variable: '--font-jost',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://saahvik.com'),
  alternates: { canonical: '/' },
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    'website design Sikar',
    'hostel website Sikar',
    'coaching centre website Sikar',
    'Google Business Profile setup',
    'mobile app development',
    'hostel management software',
    'custom ERP development',
    'Saahvik',
  ],
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    type: 'website',
  },
};

const localBusiness = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'SAAHVIK Digital Solutions',
  url: 'https://saahvik.com',
  description: site.description,
  telephone: [site.whatsappDisplay.replace(/\s/g, ''), site.phoneDisplay.replace(/\s/g, '')],
  email: site.email,
  founder: { '@type': 'Person', name: site.founder },
  address: { '@type': 'PostalAddress', addressLocality: 'Sikar', addressRegion: 'Rajasthan', addressCountry: 'IN' },
  areaServed: ['Sikar', 'Rajasthan', 'India'],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '20:00',
  },
  sameAs: [site.googleProfile],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.variable} ${cormorant.variable} ${jost.variable}`}>
      <body>
        <noscript>
          {/* Without JS the IntersectionObserver never fires — show everything. */}
          <style>{'.reveal{opacity:1 !important;transform:none !important}'}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
        />
        {children}
        <AdsTracking />
      </body>
    </html>
  );
}
