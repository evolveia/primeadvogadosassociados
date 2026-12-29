import { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/office';

const AUTOPLAY_INTERVAL_MS = 7200;

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  const goTo = useCallback((index: number) => {
    const total = HERO_SLIDES.length;
    setActiveIndex(((index % total) + total) % total);
  }, []);

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollOffset(Math.min(window.scrollY, 900));
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="inicio"
      aria-label="Destaques institucionais"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-obsidian"
    >
      {/* Camadas de imagem com fade + Ken Burns + parallax */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          transform: `translate3d(0, ${scrollOffset * 0.22}px, 0)`,
          willChange: 'transform',
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-[1200ms] ease-out ${
                isActive ? 'z-[1] opacity-100' : 'z-0 opacity-0'
              }`}
            >
              <img
                key={isActive ? `${slide.id}-active-${activeIndex}` : slide.id}
                src={slide.image}
                alt={slide.imageAlt}
                referrerPolicy="no-referrer"
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`h-full w-full object-cover object-center brightness-[1.2] ${
                  isActive ? 'hero-ken-burns' : 'scale-105'
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Overlays escuros suavizados (-20%) para preservar luminosidade + contraste de leitura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-obsidian/58 via-obsidian/28 to-obsidian/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-obsidian/68 via-obsidian/5 to-obsidian/18"
      />

      {/* Conteúdo editorial do slide */}
      <div
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-28 pt-32 md:px-10 md:pb-24 md:pt-40"
        style={{
          transform: `translate3d(0, ${scrollOffset * -0.06}px, 0)`,
          opacity: Math.max(0.25, 1 - scrollOffset / 820),
        }}
      >
        <div key={currentSlide.id} className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gold/85" />
            <span className="text-xs font-medium tracking-[0.22em] text-champagne uppercase [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
              {currentSlide.eyebrow}
            </span>
          </div>

          <h1
            className="font-display text-ivory [text-wrap:balance] [text-shadow:0_2px_18px_rgba(0,0,0,0.65)]"
            style={{
              fontSize: 'clamp(2.5rem, 5.2vw, 4.75rem)',
              lineHeight: 1.06,
              letterSpacing: '-0.015em',
              fontWeight: 600,
            }}
          >
            {currentSlide.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivory/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] md:text-lg md:leading-[1.7]">
            {currentSlide.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={currentSlide.ctaTarget}
              className="btn-gold-primary inline-flex min-h-[48px] items-center gap-2.5 rounded-sm px-7 py-3 text-sm font-semibold tracking-[0.04em] whitespace-nowrap shrink-0"
            >
              <span>{currentSlide.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={currentSlide.ctaTarget === '#areas' ? '#contato' : '#areas'}
              className="btn-gold-outline inline-flex min-h-[48px] items-center rounded-sm px-6 py-3 text-sm font-medium tracking-[0.04em] whitespace-nowrap shrink-0"
            >
              {currentSlide.ctaTarget === '#areas'
                ? 'Solicitar Atendimento'
                : 'Áreas de Atuação'}
            </a>
          </div>
        </div>
      </div>

      {/* Navegação manual e indicadores dourados minimalistas com folga para o botão flutuante */}
      <div className="absolute inset-x-0 bottom-7 z-20 mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 pr-24 sm:px-6 sm:pr-28 md:bottom-10 md:px-10 md:pr-28">
        <div
          className="flex items-center gap-2.5 sm:gap-4"
          role="tablist"
          aria-label="Slides em destaque"
        >
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Exibir slide ${idx + 1}: ${slide.title}`}
                onClick={() => goTo(idx)}
                className="group flex min-h-[44px] items-center py-2"
              >
                <span
                  className={`block h-[2px] transition-all duration-500 ${
                    isActive
                      ? 'w-8 bg-gradient-to-r from-gold to-champagne sm:w-12'
                      : 'w-4 bg-ivory/30 group-hover:w-7 group-hover:bg-gold/70 sm:w-6'
                  }`}
                />
              </button>
            );
          })}
          <span className="ml-0.5 text-[11px] font-medium tracking-[0.12em] text-warm-gray tabular-figures sm:ml-1 sm:text-xs sm:tracking-[0.14em]">
            0{activeIndex + 1} / 0{HERO_SLIDES.length}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Slide anterior"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-bronze/45 bg-obsidian/65 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-gold/10 hover:text-champagne sm:h-11 sm:w-11"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próximo slide"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-bronze/45 bg-obsidian/65 text-ivory/85 backdrop-blur-sm transition-all duration-300 hover:border-champagne hover:bg-gold/10 hover:text-champagne sm:h-11 sm:w-11"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
