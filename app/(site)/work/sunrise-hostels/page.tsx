import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { whatsappLink } from '@/lib/site';
import '../../home.css';

export const metadata: Metadata = {
  title: 'Sunrise Hostels, Sikar: Hostel Website Case Study',
  description:
    'How Saahvik built the website for Sunrise Hostels, a boys and girls hostel for NEET and JEE students on Nawalgarh Road, Sikar.',
  alternates: { canonical: '/work/sunrise-hostels' },
};

export default function SunriseCaseStudy() {
  return (
    <>
      <section className="section">
        <div className="container sv-narrow">
          <span className="sv-kicker">Case study · Website</span>
          <h1 className="sv-h2">Sunrise Hostels, Nawalgarh Road, Sikar</h1>
          <p className="sv-lede">
            Sunrise Hostels is a boys and girls hostel for students preparing for NEET and JEE in Sikar.
            Saahvik built its website so that families can see the hostel properly before they visit.
          </p>
          <figure className="sv-shot" style={{ marginTop: 32 }}>
            <div className="sv-shot__bar">
              <i /><i /><i />
              <span>sunrisehostels.org</span>
            </div>
            <Image src="/work/sunrise-hostels.jpg" width={1120} height={630} alt="Homepage of the Sunrise Hostels website" priority />
          </figure>
        </div>
      </section>

      <section className="section sv-tint">
        <div className="container sv-narrow">
          <h2 className="sv-h2">What the hostel needed</h2>
          <p className="sv-lede">
            Most new students and their parents arrive in Sikar from other towns. They want to see rooms,
            food and the location before they travel, and they want a quick way to ask about availability.
          </p>
          <h2 className="sv-h2" style={{ marginTop: 40 }}>What we built</h2>
          <ul className="sv-ticks">
            <li>Separate sections for the boys and girls hostel wings</li>
            <li>Room details and photo galleries</li>
            <li>Mess and facilities information</li>
            <li>Location map for Nawalgarh Road</li>
            <li>Room enquiries straight to WhatsApp</li>
            <li>Designed for phones first, since most parents browse on mobile</li>
          </ul>
          <div className="sv-actions">
            <a className="sv-btn sv-btn--ghost" href="https://sunrisehostels.org/" target="_blank" rel="noopener noreferrer">
              Visit sunrisehostels.org ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container sv-narrow">
          <h2 className="sv-h2">Run a hostel or PG in Sikar?</h2>
          <p className="sv-lede">
            We can build a preview of your hostel&apos;s website in 7 days. You pay only if you like it.
          </p>
          <div className="sv-actions">
            <a className="sv-btn sv-btn--primary" href={whatsappLink('Hi Saahvik, I saw the Sunrise Hostels website and want one for my hostel.')} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <Link className="sv-btn sv-btn--ghost" href="/hostel-website-sikar">Hostel websites</Link>
          </div>
        </div>
      </section>
    </>
  );
}
