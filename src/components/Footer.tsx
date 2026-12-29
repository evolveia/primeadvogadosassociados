import { BRAND_ASSETS, OFFICE_INFO } from '../data/office';

function XSocialIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramSocialIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookSocialIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
      <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-bronze/40 bg-obsidian py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 sm:flex-row md:px-10">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-5">
          <a href="#inicio" aria-label={OFFICE_INFO.fullName} className="shrink-0">
            <img
              src={BRAND_ASSETS.monogram}
              alt="Prime — Advogados Associados"
              className="h-11 w-11 object-contain opacity-95 transition-opacity hover:opacity-100"
            />
          </a>
          <p className="text-center text-xs tracking-[0.04em] text-warm-gray sm:text-left">
            © {year} {OFFICE_INFO.fullName}
          </p>
        </div>

        {/* Apenas os ícones das redes sociais: X, Instagram e Facebook */}
        <div className="flex items-center gap-5" aria-label="Redes sociais">
          <a
            href={OFFICE_INFO.social.x}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X"
            className="flex h-10 w-10 items-center justify-center text-ivory/75 transition-colors duration-300 hover:text-champagne"
          >
            <XSocialIcon />
          </a>
          <a
            href={OFFICE_INFO.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center text-ivory/75 transition-colors duration-300 hover:text-champagne"
          >
            <InstagramSocialIcon />
          </a>
          <a
            href={OFFICE_INFO.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="flex h-10 w-10 items-center justify-center text-ivory/75 transition-colors duration-300 hover:text-champagne"
          >
            <FacebookSocialIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
