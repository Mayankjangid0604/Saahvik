'use client';

import { useState } from 'react';

type Row = [service: string, estimate: string, includes: string];

const PRICES: Record<'inr' | 'usd', Row[]> = {
  inr: [
    ['Google Maps listing setup', '₹999 – ₹2,999+', 'Profile setup or cleanup, photos, services, hours, category'],
    ['Simple website (1–3 pages)', '₹2,999 – ₹7,999+', 'Mobile-friendly pages, call and WhatsApp buttons, Google Map'],
    ['Business website', '₹7,999 – ₹19,999+', 'More pages, photo gallery, enquiry form, basic Google search setup'],
    ['Booking or WhatsApp automation', '₹9,999 – ₹29,999+', 'Online booking or forms, automatic replies, list of all leads'],
    ['Custom software or ERP', '₹19,999 – ₹99,999+', 'Billing, fees, stock or staff modules, reports, printable receipts'],
    ['Mobile app', '₹24,999 – ₹74,999+', 'Android and iPhone app, admin panel, help with store listing'],
  ],
  usd: [
    ['Website', '$199 – $699+', 'Mobile-first pages, contact forms, on-page SEO, Google setup'],
    ['Web application', '$699 – $1,999+', 'Custom features, user accounts, admin panel, integrations'],
    ['Mobile app', '$1,499+', 'Android and iOS app, backend, store submission help'],
    ['Automation', 'Quoted after a free call', 'Lead capture, CRM and WhatsApp or email flows'],
  ],
};

export default function PriceTable() {
  const [cur, setCur] = useState<'inr' | 'usd'>('inr');
  return (
    <>
      <div className="sv-toggle" role="group" aria-label="Currency">
        <button type="button" aria-pressed={cur === 'inr'} onClick={() => setCur('inr')}>
          India (₹)
        </button>
        <button type="button" aria-pressed={cur === 'usd'} onClick={() => setCur('usd')}>
          International ($)
        </button>
      </div>
      <table className="sv-table">
        <thead>
          <tr>
            <th>Service</th>
            <th>Estimate</th>
            <th>Usually includes</th>
          </tr>
        </thead>
        <tbody>
          {PRICES[cur].map(([s, e, i]) => (
            <tr key={s}>
              <td className="sv-table__svc">{s}</td>
              <td className="sv-table__amt">{e}</td>
              <td className="sv-table__inc">{i}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
