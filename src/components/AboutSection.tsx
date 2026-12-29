import { Star } from 'lucide-react';
import { ABOUT_SECTION, OFFICE_INFO } from '../data/office';
import { useScrollReveal, useSectionParallax } from '../hooks/useScrollReveal';

export default function AboutSection() {
  const { containerRef, transform } = useSectionParallax<HTMLElement>(44);
  const { ref: revealRef, isVisible } = useScrollReveal<HTMLDivElement>(0.15);

  return (
    <section
      id="escritorio"
      ref={containerRef}
      aria-labelledby="titulo-escritorio"
      className="relative scroll-mt-20 overflow-hidden border-t border-bronze/25 bg-obsidian-soft py-24 md:scroll-mt-[88px] md:py-32"
    >
      {/* Imagem de fundo sutil com parallax */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-16 inset-x-0 opacity-[0.36]"
        style={{
          transform: `translate3d(0, ${transform.y}px, 0) scale(${transform.scale})`,
          willChange: 'transform',
        }}
      >
        <img
          src={ABOUT_SECTION.backgroundImage}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Overlays escuros */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian-soft/80 via-obsidian-soft/60 to-obsidian/80"
      />

      <div
        ref={revealRef}
        className={`reveal-block relative z-10 mx-auto max-w-7xl px-6 md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Coluna Editorial Principal */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                {ABOUT_SECTION.eyebrow}
              </span>
            </div>

            <h2
              id="titulo-escritorio"
              className="font-display text-ivory [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)',
                lineHeight: 1.12,
                fontWeight: 600,
              }}
            >
              {ABOUT_SECTION.title}
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.78] text-warm-gray md:text-base">
              {ABOUT_SECTION.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[66ch]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Coluna Reputação Google (selo discreto e sofisticado) */}
          <div className="lg:col-span-5 lg:pt-8">
            <div className="border border-bronze/35 bg-charcoal/85 p-8 backdrop-blur-sm md:p-10">
              <div className="flex items-center justify-between border-b border-bronze/25 pb-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.16em] text-warm-gray uppercase">
                    Avaliação verificada no Google
                  </p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-semibold text-champagne tabular-figures">
                      {OFFICE_INFO.googleRating}
                    </span>
                    <span className="text-sm text-warm-gray tabular-figures">
                      / {OFFICE_INFO.googleRatingScale}
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center gap-1"
                  aria-label="Avaliação cinco de cinco estrelas"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-gold text-gold"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <p className="text-sm leading-relaxed text-ivory/90 tabular-figures">
                  Classificação máxima sustentada por{' '}
                  <strong className="font-semibold text-champagne">
                    {OFFICE_INFO.googleReviewsCount} avaliações
                  </strong>{' '}
                  de clientes atendidos.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-warm-gray">
                  <span>{OFFICE_INFO.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>Agendamento prévio</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Destaque visual institucional */}
        <figure className="mt-16 overflow-hidden border border-bronze/35 bg-obsidian">
          <img
            src={ABOUT_SECTION.institutionalBanner}
            alt={ABOUT_SECTION.institutionalBannerAlt}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="aspect-[1200/630] w-full object-cover object-center"
          />
        </figure>

        {/* Pilares de atuação em linha horizontal */}
        <div className="mt-16 grid gap-10 border-t border-bronze/25 pt-12 md:grid-cols-3 md:gap-12">
          {ABOUT_SECTION.pillars.map((pillar) => (
            <article key={pillar.index} className="group">
              <p className="font-display text-2xl font-medium text-gold/80 tabular-figures transition-colors group-hover:text-champagne">
                {pillar.index}.
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-warm-gray">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
