import Link from 'next/link';
import { site, whatsappLink } from '@/lib/site';
import LogoWordmark from './brand/LogoWordmark';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <LogoWordmark width={320} tagline />
        </div>
        <div className="site-footer__grid" style={{ marginTop: 36 }}>
          <div>
            <p style={{ opacity: 0.75, fontSize: '0.94rem', maxWidth: '36ch' }}>
              Websites, mobile apps, Google Maps listings and custom software
              for local businesses. Based in Sikar, Rajasthan. Working online
              with clients across India and abroad.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/#demos">Demos</Link></li>
              <li><Link href="/#offers">Start Small</Link></li>
              <li><Link href="/#work">Our Work</Link></li>
              <li><Link href="/hostel-website-sikar">Hostel &amp; PG websites</Link></li>
              <li><Link href="/coaching-website-sikar">Coaching websites</Link></li>
              <li><Link href="/#faq">FAQ</Link></li>
              <li><Link href="/#contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                {site.founder} — {site.founderTitle}
              </li>
              <li>
                Call: <a href={`tel:${site.phoneDisplay.replace(/\s/g, '')}`}>{site.phoneDisplay}</a>
              </li>
              <li>
                WhatsApp: <a href={whatsappLink('Hi Saahvik! I would like to know more about your services.')} target="_blank" rel="noopener noreferrer">{site.whatsappDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>{site.hours}</li>
              <li>{site.location}</li>
              <li>
                <a href={whatsappLink('Hi Saahvik! I would like to know more about your services.')} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} SAAHVIK Digital Solutions · Sikar, Rajasthan</span>
          <span>Websites · Apps · Software</span>
        </div>
      </div>
    </footer>
  );
}
