import Link from "next/link";
import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link href="/" className="brand-lockup" aria-label="Baker Street Boxing home">
          <span className="brand-badge display-font" aria-hidden="true">
            b
          </span>
          <span className="brand-text">
            <span className="brand-title display-font">Baker Street Boxing</span>
            <span className="brand-subtitle">Technique. Conditioning. Community.</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="nav-link">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
