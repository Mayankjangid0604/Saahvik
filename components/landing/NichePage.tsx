import Image from 'next/image';
import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import '../../app/(site)/home.css';

type Pair = readonly [string, string];

export type NichePageProps = {
  kicker: string;
  title: React.ReactNode;
  intro: string;
  waMessage: string;
  problemsTitle: string;
  problems: readonly string[];
  featuresTitle: string;
  features: readonly Pair[];
  priceNote: string;
  faqs: readonly Pair[];
};

const tel = `tel:${site.phoneDisplay.replace(/\s/g, '')}`;

/** Shared layout for the Sikar niche landing pages (hostels, coaching). */
export default function NichePage(p: NichePageProps) {
  return (
    <>
      <section className="sv-hero">
        <div className="container sv-hero__grid">
          <div>
            <span className="sv-kicker">{p.kicker}</span>
            <h1 className="sv-hero__title">{p.title}</h1>
            <p className="sv-hero__sub">{p.intro}</p>
            <div className="sv-actions">
              <a className="sv-btn sv-btn--primary" href={whatsappLink(p.waMessage)} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
              <a className="sv-btn sv-btn--ghost" href={tel}>
                Call {site.phoneDisplay.replace('+91 ', '')}
              </a>
            </div>
            <div className="sv-trial">
              <b>7-day risk-free trial</b>
              <span>We build a working preview first. If you don&apos;t like it, you pay nothing.</span>
            </div>
          </div>
          <figure className="sv-shot">
            <div className="sv-shot__bar">
              <i /><i /><i />
              <span>sunrisehostels.org</span>
            </div>
            <Image src="/work/sunrise-hostels.jpg" width={1120} height={630} alt="Homepage of the Sunrise Hostels website, built by Saahvik" priority />
            <figcaption>
              Our work: Sunrise Hostels, Sikar · <Link href="/work/sunrise-hostels">Read the story</Link>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="section sv-tint">
        <div className="container sv-narrow">
          <div className="sv-head">
            <span className="sv-kicker">Why it matters</span>
            <h2 className="sv-h2">{p.problemsTitle}</h2>
          </div>
          <ul className="sv-ticks">
            {p.problems.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">What you get</span>
            <h2 className="sv-h2">{p.featuresTitle}</h2>
          </div>
          <div className="sv-grid3">
            {p.features.map(([title, text]) => (
              <article key={title} className="sv-card">
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="sv-note-small" style={{ marginTop: 24 }}>{p.priceNote}</p>
        </div>
      </section>

      <section className="section sv-tint">
        <div className="container sv-narrow">
          <div className="sv-head">
            <span className="sv-kicker">FAQ</span>
            <h2 className="sv-h2">Questions owners ask</h2>
          </div>
          {p.faqs.map(([q, a]) => (
            <details key={q} className="sv-faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section sv-contact pat-sparkle">
        <div className="container sv-narrow">
          <span className="sv-kicker">Start with a free preview</span>
          <h2 className="sv-h2">Send us a WhatsApp message</h2>
          <p className="sv-lede">
            Tell us your business name. We build a preview in 7 days, and you pay only if you like it.
            We reply in Hindi or English, {site.hours}.
          </p>
          <div className="sv-actions">
            <a className="sv-btn sv-btn--accent" href={whatsappLink(p.waMessage)} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
            <Link className="sv-btn sv-btn--ghost" href="/#offers">See how to start</Link>
          </div>
        </div>
      </section>
    </>
  );
}
