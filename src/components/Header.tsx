import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS, NAV_LINKS, OFFICE_INFO } from '../data/office';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#inicio');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Number.POSITIVE_INFINITY };
        const rect = el.getBoundingClientRect();
        return { href: link.href, top: Math.abs(rect.top - 120) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (y < 140) {
        setActiveHref('#inicio');
      } else if (offsets[0]) {
        setActiveHref(offsets[0].href);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-bronze/35 bg-obsidian/88 shadow-[0_8px_32px_rgba(0,0,0,0.65)] backdrop-blur-md'
          : 'border-b-0 bg-gradient-to-b from-obsidian/55 via-obsidian/10 to-obsidian/0'
      }`}
    >
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between gap-8 px-6 md:h-[88px] md:px-10">
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="flex shrink-0 items-center transition-opacity duration-300 hover:opacity-90"
          aria-label={OFFICE_INFO.fullName}
        >
          <img
            src={BRAND_ASSETS.logoTransparent}
            alt="Prime — Advogados Associados"
            className="h-10 w-auto object-contain sm:h-11 md:h-12"
          />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 md:flex lg:ml-auto"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-active={activeHref === link.href}
              className={`nav-link-gold whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.06em] transition-colors duration-300 ${
                activeHref === link.href
                  ? 'text-champagne'
                  : 'text-ivory/85 hover:text-champagne'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="menu-movel"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-bronze/45 bg-obsidian-soft/70 text-gold transition-colors hover:border-champagne hover:text-champagne md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="menu-movel"
          aria-label="Navegação móvel"
          className="border-t border-bronze/25 bg-obsidian/96 px-6 py-6 backdrop-blur-lg md:hidden"
        >
          <ul className="flex flex-col divide-y divide-bronze/20">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex min-h-[48px] items-center justify-between text-base font-medium tracking-wide transition-colors ${
                    activeHref === link.href
                      ? 'text-champagne'
                      : 'text-ivory/90 hover:text-champagne'
                  }`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-xs text-gold/70">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
