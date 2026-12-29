import { ArrowUpRight } from 'lucide-react';
import { PRACTICE_AREAS, type PracticeArea } from '../data/office';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface PracticeAreasProps {
  onSelectArea: (area: PracticeArea) => void;
}

export default function PracticeAreas({ onSelectArea }: PracticeAreasProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="areas"
      aria-labelledby="titulo-areas"
      className="relative scroll-mt-20 border-t border-bronze/25 bg-obsidian py-24 md:scroll-mt-[88px] md:py-32"
    >
      <div
        ref={ref}
        className={`reveal-block mx-auto max-w-7xl px-6 md:px-10 ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold/75" />
              <span className="text-xs font-medium tracking-[0.2em] text-gold uppercase">
                Especialidades
              </span>
            </div>
            <h2
              id="titulo-areas"
              className="font-display text-ivory [text-wrap:balance]"
              style={{
                fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)',
                lineHeight: 1.12,
                fontWeight: 600,
              }}
            >
              Áreas de Atuação
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-warm-gray md:text-[15px]">
            Selecione uma área para conhecer em detalhes os serviços prestados e iniciar seu
            atendimento com o setor correspondente.
          </p>
        </div>

        {/* Grade arquitetônica equilibrada: 3 cards superiores + 2 amplos inferiores */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {PRACTICE_AREAS.map((area, idx) => {
            const spanClass =
              idx < 3
                ? 'lg:col-span-2'
                : idx === 3
                ? 'lg:col-span-3'
                : 'md:col-span-2 lg:col-span-3';
            const heightClass = idx < 3 ? 'aspect-[4/3] lg:aspect-[5/4]' : 'aspect-[4/3] lg:aspect-[16/9]';

            return (
              <button
                key={area.id}
                type="button"
                onClick={() => onSelectArea(area)}
                aria-label={`Ver detalhes sobre ${area.title}`}
                className={`gold-hairline-card group relative flex w-full flex-col justify-end overflow-hidden bg-charcoal text-left ${spanClass} ${heightClass}`}
              >
                {/* Fotografia única da área com fallback cromático */}
                <img
                  src={area.image}
                  alt={area.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlay escuro em gradiente (-20%) garantindo legibilidade e nitidez */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/45 to-obsidian/5 transition-opacity duration-500 group-hover:from-obsidian/76 group-hover:via-obsidian/50"
                />

                {/* Conteúdo do card */}
                <div className="relative z-10 flex w-full flex-col p-6 md:p-7">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.18em] text-gold tabular-figures">
                      {area.index}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 text-gold/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-champagne"
                    />
                  </div>

                  <h3 className="font-display text-2xl font-semibold leading-tight text-ivory transition-colors duration-300 group-hover:text-champagne md:text-[26px]">
                    {area.title}
                  </h3>

                  <p className="mt-2.5 max-w-md text-sm leading-relaxed text-ivory/78">
                    {area.shortDescription}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-gold uppercase transition-colors group-hover:text-champagne">
                    <span>Ver detalhes</span>
                    <span
                      aria-hidden="true"
                      className="h-px w-5 bg-gold/70 transition-all duration-300 group-hover:w-8 group-hover:bg-champagne"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
