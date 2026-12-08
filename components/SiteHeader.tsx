import Link from 'next/link';
import MonogramS from './brand/MonogramS';

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="site-header__brand" aria-label="Saahvik home">
          <MonogramS size={40} />
          <span className="site-header__wordmark">SAAHVIK</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          <Link href="/#services">Services</Link>
          <Link href="/#pricing">Pricing</Link>
          <Link href="/#work">Our Work</Link>
          <Link href="/templates">Templates</Link>
          <Link href="/#contact" className="site-nav__cta">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
}
