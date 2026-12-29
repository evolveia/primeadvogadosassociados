import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { PracticeArea } from '../data/office';

interface PracticeAreaModalProps {
  area: PracticeArea | null;
  onClose: () => void;
  onRequestService: (areaTitle: string) => void;
}

export default function PracticeAreaModal({
  area,
  onClose,
  onRequestService,
}: PracticeAreaModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!area) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [area, onClose]);

  if (!area) return null;

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-50 flex items-center justify-center bg-obsidian/84 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-area-titulo"
      onClick={onClose}
    >
      <div
        className="modal-content-enter relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-bronze/45 bg-charcoal shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho fotográfico */}
        <div className="relative h-48 w-full overflow-hidden sm:h-56">
          <img
            src={area.image}
            alt={area.imageAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/35 to-obsidian/10"
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de detalhes"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-sm border border-bronze/50 bg-obsidian/70 text-ivory transition-colors hover:border-champagne hover:text-champagne"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-8">
            <span className="text-xs font-medium tracking-[0.2em] text-gold tabular-figures">
              Área {area.index}
            </span>
            <h3
              id="modal-area-titulo"
              className="mt-1 font-display text-3xl font-semibold text-ivory sm:text-4xl"
            >
              {area.title}
            </h3>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-sm leading-[1.75] text-warm-gray sm:text-[15px]">
            {area.fullDescription}
          </p>

          <div className="border-t border-bronze/25 pt-6">
            <h4 className="text-xs font-medium tracking-[0.18em] text-champagne uppercase">
              Principais Frentes de Atuação
            </h4>
            <ul className="mt-4 space-y-3">
              {area.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ivory/90"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-bronze/25 pt-6 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="btn-gold-outline min-h-[46px] rounded-sm px-5 py-2.5 text-sm font-medium"
            >
              Fechar
            </button>
            <button
              type="button"
              onClick={() => onRequestService(area.title)}
              className="btn-gold-primary inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm px-6 py-2.5 text-sm font-semibold"
            >
              <span>Solicitar atendimento nesta área</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
