import Image from 'next/image';
import Link from 'next/link';
import Reveal from '@/components/Reveal';
import Jali from '@/components/brand/Jali';
import { site, whatsappLink } from '@/lib/site';
import './home.css';

const SERVICES = [
  ['Google Maps listing', 'Set up or fix your Google Business Profile with photos, services, hours and the right category, so people nearby find and call you.'],
  ['Websites', 'Simple, fast websites that work well on phones, with call, WhatsApp and map buttons on every page.'],
  ['Booking & WhatsApp automation', 'Online booking, enquiry forms and automatic WhatsApp or email replies, so no customer gets missed.'],
  ['Mobile apps', 'Android and iPhone apps for bookings, orders, students or members.'],
  ['Custom software & ERP', 'Billing, fees, stock, staff and reports, made for the way your business works.'],
  ['Hostel & PG software', 'Rooms, students, fees, reminders and salary in one place. Already used at a hostel in Sikar.'],
  ['Wedding websites', 'An invite page with the event schedule, venue maps, photos and RSVP on WhatsApp. Ready in 1 day.', '/wedding'],
  ['Cafe menu & table QR ordering', 'Customers scan the QR code on their table, see your menu with photos, and send their order to your WhatsApp with the table number.', '/cafe'],
] as const satisfies readonly (readonly [string, string] | readonly [string, string, string])[];

const DEMOS = [
  ['Wedding website', 'Invite page with the event schedule, venue maps, photos and RSVP on WhatsApp. Two looks: Rajasthani and modern.', '/wedding'],
  ['Cafe QR menu', 'Customers scan the QR on their table, see the menu and send the order to your WhatsApp. Printable table cards included.', '/cafe'],
  ['Restaurant digital menu', 'A phone-friendly menu that the owner updates from a simple Google Sheet, with no app to learn.', '/restaurant'],
  ['Shop, salon & cafe websites', 'Three small-business websites: a cafe, a beauty salon and a clothing boutique.', '/tbilisi'],
  ['Saahvik HOME hostel software', 'Rooms, residents, fees, staff and reports for hostels and PGs. Try the free month.', 'https://app.saahvik.com'],
  ['Sunrise Hostels, Sikar', 'A real client website we built. See what we made and why.', '/work/sunrise-hostels'],
] as const;

const STEPS = [
  ['Tell us what you need', 'A short call or WhatsApp chat about your business and customers.'],
  ['We build a preview', 'Within 7 days you get a working preview link to open on your phone.'],
  ['Check and suggest changes', 'Open it on your phone, show your family or staff, ask for edits.'],
  ['Approve, then pay', 'Pay a deposit only if you like it. It becomes fully yours after the final payment.'],
] as const;

const FAQS = [
  ['Do I really pay nothing upfront?', 'Yes. We build a preview first. You pay a deposit only after you have seen it and approved it.'],
  ['How much will it cost?', 'It depends on what you need. A 2-page website and a 10-page website with booking are very different jobs. After a short chat we give you one clear price before we start, and you pay only after you have seen the work.'],
  ['Who owns the website?', 'You do. After the final payment, the website and its content are fully yours.'],
  ['How long does it take?', 'A preview is ready within 7 days. A simple website usually goes live within two weeks of approval. Apps and software take longer, and we give you a timeline first.'],
  ['Can you meet in person?', 'Yes, if you are in or near Sikar. Otherwise we work over WhatsApp, phone and video call.'],
  ['Can I make changes later?', 'Yes. We can add a simple admin panel so you can update things yourself, or make changes for you.'],
] as const;

const tel = `tel:${site.phoneDisplay.replace(/\s/g, '')}`;

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function HomePage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="sv-hero">
        <div className="container sv-hero__grid">
          <div>
            <span className="sv-kicker">Websites · Apps · Software · Sikar</span>
            <h1 className="sv-hero__title">
              Websites and apps for local businesses in Sikar, <em>built before you pay</em>.
            </h1>
            <p className="sv-hero__sub">
              We make websites, mobile apps and simple business software, and set up
              your Google Maps listing so nearby customers can find you. Based in Sikar,
              working with clients across India and abroad.
            </p>
            <div className="sv-actions">
              <a className="sv-btn sv-btn--primary" href={whatsappLink('Hi Saahvik, I want to try the 7-day free trial.')} target="_blank" rel="noopener noreferrer">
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
            <figcaption>Recent work: Sunrise Hostels, Sikar</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- Trust row ---------- */}
      <section className="sv-trust">
        <div className="container sv-trust__grid">
          <div><b>Verified on Google</b><a className="sv-trust__link" href={site.googleProfile} target="_blank" rel="noopener noreferrer">See our Google profile →</a></div>
          <div><b>Local to Sikar</b><span>Meet in person or work online</span></div>
          <div><b>No advance payment</b><span>Pay only after you approve</span></div>
          <div><b>Talk to the founder</b><span>Direct contact, no call centre</span></div>
        </div>
      </section>

      {/* ---------- Starter offers ---------- */}
      <section className="sv-offers" id="offers">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">Start small</span>
            <h2 className="sv-h2">Two simple ways to begin</h2>
            <p className="sv-lede">Most local customers search on Google Maps before they call. Start with your listing, then add a website when you are ready.</p>
          </div>
          <div className="sv-offers__grid">
            <article className="sv-offer sv-offer--main">
              <span className="sv-offer__tag">Most popular</span>
              <h3>Google Maps Fix</h3>
              <p className="sv-offer__note">Pay only after it&apos;s done</p>
              <ul className="sv-ticks">
                <li>Right business category and description</li>
                <li>Services, hours, phone and location checked</li>
                <li>Photos added so the listing looks active</li>
                <li>A review link you can send to customers</li>
              </ul>
              <a className="sv-btn sv-btn--primary" href={whatsappLink('Hi Saahvik, I want the Google Maps Fix for my business.')} target="_blank" rel="noopener noreferrer">Get the Google Maps Fix</a>
            </article>
            <article className="sv-offer">
              <h3>Google listing + one-page website</h3>
              <p className="sv-offer__note">Free preview first</p>
              <ul className="sv-ticks">
                <li>Everything in the Google Maps Fix</li>
                <li>A one-page website with call, WhatsApp and map buttons</li>
                <li>See the preview before paying anything</li>
                <li>Pay in two parts: on approval and at launch</li>
              </ul>
              <a className="sv-btn sv-btn--ghost" href={whatsappLink('Hi Saahvik, I want the Google listing + one-page website.')} target="_blank" rel="noopener noreferrer">Ask about this</a>
            </article>
          </div>
          <p className="sv-reassure">Small fixes start from ₹999. Free preview first, and you pay only after it&apos;s done.</p>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section className="section" id="services">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">What we do</span>
            <h2 className="sv-h2">Small jobs or big ones</h2>
            <p className="sv-lede">Many clients start with a Google listing or a simple website and grow from there.</p>
          </div>
          <div className="sv-grid3">
            {SERVICES.map(([title, text, demo]: readonly string[], i) => (
              <Reveal key={title} delay={i * 60}>
                <article className="sv-card">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  {demo && (
                    <a className="sv-card__from" href={demo} target="_blank" rel="noopener noreferrer">See a sample ↗</a>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Demos ---------- */}

      <div className="sv-divider" aria-hidden="true"><span /></div>
      <section className="section sv-tint" id="demos">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">Demos</span>
            <h2 className="sv-h2">Open a sample on your phone</h2>
            <p className="sv-lede">These are working samples. Yours is made with your own name, photos and details.</p>
          </div>
          <div className="sv-grid3">
            {DEMOS.map(([title, text, href], i) => (
              <Reveal key={title} delay={i * 60}>
                <a className="sv-card sv-demo" href={href} target="_blank" rel="noopener noreferrer">
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <span className="sv-card__from">Open demo ↗</span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Trial ---------- */}

      <div className="sv-divider" aria-hidden="true"><span /></div>
      <section className="section" id="trial">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">7-day free trial</span>
            <h2 className="sv-h2">See your website before you pay for it</h2>
          </div>
          <ol className="sv-steps">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <span className="sv-steps__n">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className="sv-promise"><b>Not happy with the preview?</b> Just tell us. You owe nothing.</p>
        </div>
      </section>

      {/* ---------- Work ---------- */}

      <div className="sv-divider" aria-hidden="true"><span /></div>
      <section className="section sv-tint" id="work">
        <div className="container">
          <div className="sv-head">
            <span className="sv-kicker">Our work</span>
            <h2 className="sv-h2">Built for businesses in Sikar</h2>
            <p className="sv-lede">Two hostels we have worked with: one public website and one management system for the office.</p>
          </div>
          <div className="sv-work">
            <article className="sv-case">
              <Image src="/work/sunrise-hostels.jpg" width={1120} height={630} alt="Sunrise Hostels website homepage" />
              <div className="sv-case__body">
                <span className="sv-case__kind">Website</span>
                <h3>Sunrise Hostels, Nawalgarh Road</h3>
                <p>A boys and girls hostel for NEET and JEE students. Their website shows the hostel wings, rooms, mess, photo galleries and location, and takes room enquiries on WhatsApp.</p>
                <Link href="/work/sunrise-hostels">Read how we built it →</Link>
                <a href="https://sunrisehostels.org/" target="_blank" rel="noopener noreferrer">Visit sunrisehostels.org →</a>
              </div>
            </article>
            <article className="sv-case">
              <div className="sv-case__body">
                <span className="sv-case__kind">Custom software</span>
                <h3>Madhuvan Hostels</h3>
                <p>A hostel management application for the office, replacing registers and spreadsheets.</p>
                <ul className="sv-ticks">
                  <li>Student records and room allocation</li>
                  <li>Fee collection with reminders</li>
                  <li>Fines, ledger and reports</li>
                  <li>Staff salary and receipts</li>
                  <li>Printable invoices</li>
                  <li>More than one branch</li>
                </ul>
              </div>
            </article>
          </div>
          <div className="sv-soon">
            <p><b>Coming soon: Saahvik Hostel Management Software.</b> Based on what we built for hostels in Sikar, for any hostel or PG owner.</p>
            <a className="sv-btn sv-btn--ghost" href={whatsappLink('Hi Saahvik, please tell me when the hostel software is ready.')} target="_blank" rel="noopener noreferrer">Get notified</a>
          </div>
        </div>
      </section>

      {/* ---------- About ---------- */}

      <div className="sv-divider" aria-hidden="true"><span /></div>
      <section className="section" id="about">
        <div className="container sv-about">
          <div className="sv-avatar" aria-hidden="true">MJ</div>
          <div>
            <span className="sv-kicker">About</span>
            <h2 className="sv-h2">A small team you can talk to</h2>
            <p>Saahvik is run by {site.founder} from Sikar, Rajasthan. We work online, so there is no big office and no extra cost passed on to you. You deal with the person building your project, from the first call to after launch.</p>
            <p>We started with hostels in Sikar and now build for shops, clinics, coaching centres and other local businesses, as well as clients outside India.</p>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}

      <div className="sv-divider" aria-hidden="true"><span /></div>
      <section className="section sv-tint" id="faq">
        <div className="container sv-narrow">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
          <div className="sv-head">
            <span className="sv-kicker">FAQ</span>
            <h2 className="sv-h2">Questions people ask</h2>
          </div>
          {FAQS.map(([q, a]) => (
            <details key={q} className="sv-faq">
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Contact ---------- */}
      <section className="section sv-contact" id="contact">
        <Jali id="jali-contact" hole="rgba(201, 169, 110, 0.055)" light="rgba(245, 240, 232, 0.025)" />
        <div className="container sv-contact__grid">
          <div>
            <span className="sv-kicker">Contact</span>
            <h2 className="sv-h2">Get in touch</h2>
            <p className="sv-lede">WhatsApp is usually the fastest. We reply in Hindi or English.</p>
            <div className="sv-actions">
              <a className="sv-btn sv-btn--accent" href={whatsappLink('Hi Saahvik, I want to know more about your services.')} target="_blank" rel="noopener noreferrer">
                Chat on WhatsApp
              </a>
              <a className="sv-btn sv-btn--ghost" href={tel}>Call now</a>
            </div>
          </div>
          <ul className="sv-contact__list">
            <li><small>WhatsApp (business)</small><a href={whatsappLink('Hi Saahvik, I want to know more about your services.')} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a></li>
            <li><small>Call (Mayank)</small><a href={tel}>{site.phoneDisplay}</a></li>
            <li><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><small>Google Business Profile</small><a href={site.googleProfile} target="_blank" rel="noopener noreferrer">SAAHVIK Digital Solutions ↗</a></li>
            <li><small>Hours</small><span>{site.hours}</span></li>
            <li><small>Location</small><span>{site.location}</span></li>
          </ul>
        </div>
      </section>

      <a className="sv-wa" href={whatsappLink('Hi Saahvik!')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" /></svg>
      </a>
    </>
  );
}
