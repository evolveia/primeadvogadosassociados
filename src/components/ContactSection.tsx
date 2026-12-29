import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Search,
  Send,
  Star,
} from 'lucide-react';
import { OFFICE_INFO, SERVICE_OPTIONS } from '../data/office';
import {
  buildContactWhatsAppUrl,
  formatBrazilPhone,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/formatters';
import { useScrollReveal } from '../hooks/useScrollReveal';
import OfficeMap from './OfficeMap';

interface ContactSectionProps {
  preselectedService: string;
  mapsQuotaExceeded?: boolean;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  message: '',
};

export default function ContactSection({
  preselectedService,
  mapsQuotaExceeded = false,
}: ContactSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(0.1);
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormValues, boolean>>>({});
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [serviceQuery, setServiceQuery] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setValues((prev) => ({ ...prev, service: preselectedService }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    setSubmittedUrl(null);
    const timer = window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [preselectedService]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    if (dropdownOpen) {
      searchInputRef.current?.focus();
    } else {
      setServiceQuery('');
    }
  }, [dropdownOpen]);

  const filteredServices = useMemo(() => {
    const query = serviceQuery.trim().toLowerCase();
    if (!query) return SERVICE_OPTIONS;
    return SERVICE_OPTIONS.filter((opt) => opt.toLowerCase().includes(query));
  }, [serviceQuery]);

  const validateField = (nextValues: ContactFormValues, field: keyof ContactFormValues) => {
    const nextErrors = validateContactForm(nextValues);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleChange = (field: keyof ContactFormValues, rawValue: string) => {
    const nextValue = field === 'phone' ? formatBrazilPhone(rawValue) : rawValue;
    const nextValues = { ...values, [field]: nextValue };
    setValues(nextValues);
    setSubmittedUrl(null);
    if (touched[field] || errors[field]) {
      validateField(nextValues, field);
    }
  };

  const handleBlur = (field: keyof ContactFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(values, field);
  };

  const handleSelectService = (option: string) => {
    const nextValues = { ...values, service: option };
    setValues(nextValues);
    setTouched((prev) => ({ ...prev, service: true }));
    setErrors((prev) => ({ ...prev, service: undefined }));
    setDropdownOpen(false);
    setSubmittedUrl(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, phone: true, email: true, service: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const whatsappUrl = buildContactWhatsAppUrl(values);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="relative scroll-mt-20 border-t border-bronze/25 bg-obsidian py-24 md:scroll-mt-[88px] md:py-32"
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
              Atendimento
            </span>
          </div>
          <h2
            id="titulo-contato"
            className="font-display text-ivory [text-wrap:balance]"
            style={{
              fontSize: 'clamp(2.1rem, 3.6vw, 3.35rem)',
              lineHeight: 1.12,
              fontWeight: 600,
            }}
          >
            Entre em Contato
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-warm-gray md:text-[15px]">
            Envie um resumo inicial do seu caso. Sua mensagem será encaminhada diretamente ao
            atendimento do escritório pelo WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Coluna Esquerda: Informações Institucionais */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-7 border-b border-bronze/25 pb-8">
              <div className="flex items-start gap-4">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-medium tracking-[0.16em] text-champagne uppercase">
                    Endereço
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">
                    {OFFICE_INFO.address}
                    <br />
                    <span className="text-warm-gray tabular-figures">
                      CEP {OFFICE_INFO.cep}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-medium tracking-[0.16em] text-champagne uppercase">
                    Horário de Funcionamento
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ivory/90">
                    {OFFICE_INFO.hoursSummary}
                  </p>
                  <p className="mt-0.5 text-xs text-warm-gray">
                    {OFFICE_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone
                  className="mt-1 h-5 w-5 shrink-0 text-gold"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-medium tracking-[0.16em] text-champagne uppercase">
                    Telefone Institucional
                  </h3>
                  <a
                    href={OFFICE_INFO.phoneHref}
                    className="mt-1.5 inline-block text-base font-medium text-ivory transition-colors hover:text-champagne tabular-figures"
                  >
                    {OFFICE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-sm leading-[1.7] text-warm-gray">
                {OFFICE_INFO.serviceMode}
              </p>

              {/* Destaque Google 5,0 / 121 avaliações */}
              <div className="border border-bronze/30 bg-charcoal p-6">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-3 font-display text-2xl font-semibold text-ivory tabular-figures">
                  {OFFICE_INFO.googleRating} / {OFFICE_INFO.googleRatingScale} no Google
                </p>
                <p className="mt-1 text-xs text-warm-gray tabular-figures">
                  Baseado em {OFFICE_INFO.googleReviewsCount} avaliações verificadas de clientes.
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário Integrado ao WhatsApp */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-bronze/35 bg-charcoal p-6 sm:p-8 md:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Nome */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="contato-nome"
                    className="mb-2 block text-xs font-medium tracking-[0.12em] text-ivory/90 uppercase"
                  >
                    Nome <span className="text-gold">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contato-nome"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    onBlur={() => handleBlur('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'erro-nome' : undefined}
                    placeholder="Seu nome completo"
                    className={`w-full rounded-sm border bg-obsidian-soft px-4 py-3 text-sm text-ivory placeholder:text-warm-gray/50 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-amber-500/80 focus:border-amber-400'
                        : 'border-bronze/35 focus:border-champagne'
                    }`}
                  />
                  {errors.name && (
                    <p id="erro-nome" role="alert" className="mt-1.5 text-xs text-champagne">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Telefone / WhatsApp */}
                <div className="sm:col-span-1">
                  <label
                    htmlFor="contato-telefone"
                    className="mb-2 block text-xs font-medium tracking-[0.12em] text-ivory/90 uppercase"
                  >
                    Telefone / WhatsApp <span className="text-gold">*</span>
                  </label>
                  <input
                    id="contato-telefone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'erro-telefone' : undefined}
                    placeholder="(91) 99999-9999"
                    className={`w-full rounded-sm border bg-obsidian-soft px-4 py-3 text-sm text-ivory placeholder:text-warm-gray/50 transition-colors focus:outline-none tabular-figures ${
                      errors.phone
                        ? 'border-amber-500/80 focus:border-amber-400'
                        : 'border-bronze/35 focus:border-champagne'
                    }`}
                  />
                  {errors.phone && (
                    <p id="erro-telefone" role="alert" className="mt-1.5 text-xs text-champagne">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* E-mail (opcional) */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contato-email"
                    className="mb-2 flex items-center justify-between text-xs font-medium tracking-[0.12em] text-ivory/90 uppercase"
                  >
                    <span>E-mail</span>
                    <span className="font-normal tracking-normal text-warm-gray normal-case">
                      Opcional
                    </span>
                  </label>
                  <input
                    id="contato-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    onBlur={() => handleBlur('email')}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'erro-email' : undefined}
                    placeholder="seuemail@exemplo.com"
                    className={`w-full rounded-sm border bg-obsidian-soft px-4 py-3 text-sm text-ivory placeholder:text-warm-gray/50 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-amber-500/80 focus:border-amber-400'
                        : 'border-bronze/35 focus:border-champagne'
                    }`}
                  />
                  {errors.email && (
                    <p id="erro-email" role="alert" className="mt-1.5 text-xs text-champagne">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Serviço / Área do Direito pesquisável */}
                <div className="relative sm:col-span-2" ref={dropdownRef}>
                  <label
                    htmlFor="contato-servico-btn"
                    className="mb-2 block text-xs font-medium tracking-[0.12em] text-ivory/90 uppercase"
                  >
                    Serviço / Área do Direito <span className="text-gold">*</span>
                  </label>
                  <button
                    id="contato-servico-btn"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    aria-describedby={errors.service ? 'erro-servico' : undefined}
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className={`flex w-full items-center justify-between rounded-sm border bg-obsidian-soft px-4 py-3 text-left text-sm transition-colors focus:outline-none ${
                      errors.service
                        ? 'border-amber-500/80'
                        : dropdownOpen
                        ? 'border-champagne'
                        : 'border-bronze/35 hover:border-gold/65'
                    } ${values.service ? 'text-ivory' : 'text-warm-gray/60'}`}
                  >
                    <span className="truncate">
                      {values.service || 'Selecione a área ou serviço'}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-gold transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-sm border border-bronze/45 bg-graphite shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                      <div className="flex items-center gap-2.5 border-b border-bronze/25 px-3.5 py-2.5">
                        <Search className="h-4 w-4 shrink-0 text-gold/75" aria-hidden="true" />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={serviceQuery}
                          onChange={(e) => setServiceQuery(e.target.value)}
                          placeholder="Buscar área do Direito..."
                          aria-label="Pesquisar área do Direito"
                          className="w-full bg-transparent text-sm text-ivory placeholder:text-warm-gray/60 focus:outline-none"
                        />
                      </div>

                      <ul
                        role="listbox"
                        aria-label="Áreas do Direito disponíveis"
                        className="max-h-60 overflow-y-auto py-1"
                      >
                        {filteredServices.length > 0 ? (
                          filteredServices.map((option) => {
                            const selected = values.service === option;
                            return (
                              <li key={option} role="option" aria-selected={selected}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectService(option)}
                                  className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                                    selected
                                      ? 'bg-gold/15 text-champagne'
                                      : 'text-ivory/88 hover:bg-obsidian-soft hover:text-champagne'
                                  }`}
                                >
                                  <span>{option}</span>
                                  {selected && (
                                    <Check className="h-4 w-4 text-gold" aria-hidden="true" />
                                  )}
                                </button>
                              </li>
                            );
                          })
                        ) : (
                          <li className="px-4 py-3 text-sm text-warm-gray">
                            Nenhuma área encontrada para "{serviceQuery}".
                          </li>
                        )}
                      </ul>
                    </div>
                  )}

                  {errors.service && (
                    <p id="erro-servico" role="alert" className="mt-1.5 text-xs text-champagne">
                      {errors.service}
                    </p>
                  )}
                </div>

                {/* Assunto / Mensagem */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="contato-mensagem"
                    className="mb-2 block text-xs font-medium tracking-[0.12em] text-ivory/90 uppercase"
                  >
                    Assunto / Mensagem <span className="text-gold">*</span>
                  </label>
                  <textarea
                    id="contato-mensagem"
                    name="message"
                    rows={5}
                    required
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'erro-mensagem' : undefined}
                    placeholder="Descreva brevemente sua situação ou dúvida jurídica..."
                    className={`w-full resize-y rounded-sm border bg-obsidian-soft px-4 py-3 text-sm leading-relaxed text-ivory placeholder:text-warm-gray/50 transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-amber-500/80 focus:border-amber-400'
                        : 'border-bronze/35 focus:border-champagne'
                    }`}
                  />
                  {errors.message && (
                    <p id="erro-mensagem" role="alert" className="mt-1.5 text-xs text-champagne">
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-warm-gray">
                  Seus dados são utilizados apenas para preparar seu atendimento no WhatsApp.
                </p>
                <button
                  type="submit"
                  className="btn-gold-primary inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-sm px-7 py-3 text-sm font-semibold whitespace-nowrap"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar pelo WhatsApp</span>
                </button>
              </div>

              {submittedUrl && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 border border-gold/45 bg-obsidian-soft p-5"
                >
                  <p className="text-sm font-medium text-champagne">
                    Atendimento preparado para o WhatsApp.
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-warm-gray">
                    Caso a nova aba não tenha aberto automaticamente, utilize o link abaixo:
                  </p>
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-gold underline underline-offset-4 transition-colors hover:text-champagne"
                  >
                    <span>Abrir conversa no WhatsApp</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Mapa interativo com geolocalização do escritório */}
        <OfficeMap quotaExceeded={mapsQuotaExceeded} />
      </div>
    </section>
  );
}
