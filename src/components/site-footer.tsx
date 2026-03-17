import Link from "next/link";
import { navLinks } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div>
            <p className="eyebrow">Visit the gym</p>
            <h2 className="brand-title">Baker Street Boxing</h2>
            <p className="footer-note">
              128 Baker Street
              <br />
              London, NW1 6XE
              <br />
              Mon-Fri: 6am-9pm
              <br />
              Sat-Sun: 8am-4pm
            </p>
          </div>

          <div>
            <p className="eyebrow">Explore</p>
            <div className="footer-links">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Contact</p>
            <div className="footer-links">
              <a href="tel:+442012345678">+44 (20) 1234 5678</a>
              <a href="mailto:hello@bakerstreetboxing.com">
                hello@bakerstreetboxing.com
              </a>
              <Link href="/contact">Book an intro session</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
