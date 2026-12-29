import { BRAND_ASSETS, TEAM_MEMBERS } from '../data/office';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function TeamSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.12);

  return (
    <section
      id="equipe"
      aria-labelledby="titulo-equipe"
      className="relative scroll-mt-20 border-t border-bronze/25 bg-obsidian-soft py-24 md:scroll-mt-[88px] md:py-32"
    >
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-7xl px-6 md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-14 max-w-2xl md:mb-16">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
            <span className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
              Corpo Jurídico
            </span>
          </div>
          <h2
            id="titulo-equipe"
            className="font-display text-ivory [text-wrap:balance]"
            style={{
              fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)',
              lineHeight: 1.12,
              fontWeight: 600,
            }}
          >
            Equipe Associada
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-warm-gray md:text-[15px]">
            Profissionais comprometidos com ética, rigor técnico e condução próxima de cada
            demanda submetida ao escritório.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="gold-hairline-card group flex flex-col bg-charcoal"
            >
              {/* Retrato editorial 3:4 com fallback institucional */}
              <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-bronze/25 bg-obsidian">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0E1728] via-obsidian to-charcoal"
                >
                  <img
                    src={BRAND_ASSETS.monogram}
                    alt=""
                    className="h-20 w-20 object-contain opacity-25"
                  />
                </div>
                <img
                  src={member.photo}
                  alt={member.photoAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="relative z-[1] h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-28 bg-gradient-to-t from-charcoal/75 via-charcoal/25 to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-medium tracking-[0.12em] text-warm-gray uppercase">
                    {member.role}
                  </span>
                  <span aria-hidden="true" className="text-bronze">
                    ·
                  </span>
                  <span className="font-medium tracking-[0.1em] text-gold tabular-figures">
                    {member.oab}
                  </span>
                </div>

                <h3 className="mt-2.5 font-display text-[26px] font-semibold leading-snug text-ivory">
                  {member.name}
                </h3>

                <div className="mt-auto pt-6">
                  <div className="border-t border-bronze/20 pt-4">
                    <p className="text-xs text-warm-gray/85">Atuação principal</p>
                    <p className="mt-1 text-sm leading-relaxed text-champagne/90">
                      {member.focus}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
