'use client';

import Link from 'next/link';
import { useState } from 'react';
import MonogramS from './brand/MonogramS';

const LINKS = [
  ['/#services', 'Services'],
  ['/#demos', 'Demos'],
  ['/#offers', 'Start Small'],
  ['/#work', 'Our Work'],
  ['/#faq', 'FAQ'],
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Saahvik home" onClick={close}>
          <MonogramS size={40} />
          <span className="site-header__wordmark">SAAHVIK</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="site-nav__link">{label}</Link>
          ))}
          <Link href="/#contact" className="site-nav__cta">Contact Us</Link>
          <button
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </nav>
      </div>
      {open && (
        <nav id="mobile-menu" className="site-menu" aria-label="Menu">
          <div className="container">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} onClick={close}>{label}</Link>
            ))}
            <Link href="/#contact" onClick={close}>Contact Us</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
