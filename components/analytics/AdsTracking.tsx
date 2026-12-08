'use client';

import Script from 'next/script';
import { useEffect } from 'react';

/**
 * Google Ads tag + click tracking for WhatsApp and phone links.
 * Does nothing until NEXT_PUBLIC_GOOGLE_ADS_ID (e.g. AW-123456789) is set in Vercel.
 * Optional conversion labels (from Google Ads > Goals > Conversions):
 *   NEXT_PUBLIC_GOOGLE_ADS_WA_LABEL   – WhatsApp clicks
 *   NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL – phone clicks
 */
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const WA_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WA_LABEL;
const CALL_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL;

type Gtag = (...args: unknown[]) => void;

export default function AdsTracking() {
  useEffect(() => {
    if (!ADS_ID) return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      const href = link?.getAttribute('href') ?? '';
      const kind = href.startsWith('https://wa.me/') ? 'whatsapp' : href.startsWith('tel:') ? 'call' : null;
      const gtag = (window as unknown as { gtag?: Gtag }).gtag;
      if (!kind || !gtag) return;
      const label = kind === 'whatsapp' ? WA_LABEL : CALL_LABEL;
      if (label) gtag('event', 'conversion', { send_to: `${ADS_ID}/${label}` });
      gtag('event', `${kind}_click`, { page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  if (!ADS_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ADS_ID}');`}
      </Script>
    </>
  );
}
