import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Edit3,
  ExternalLink,
  Send,
  X,
} from 'lucide-react';
import { BRAND_ASSETS, OFFICE_INFO, SERVICE_OPTIONS } from '../data/office';
import {
  buildAssistantWhatsAppUrl,
  getGreetingByHour,
} from '../utils/formatters';

type ConversationStep = 'ask_name' | 'ask_area' | 'ask_details' | 'summary' | 'sent';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.6 8.9c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .5a6.8 6.8 0 0 0 2.7 2.4c.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.3.6a2.3 2.3 0 0 1-1.9 1.6c-.6.1-1.4-.1-2.5-.6a8.6 8.6 0 0 1-3.9-3.5c-.6-1-.8-1.9-.6-2.7.1-.4.4-.7.8-.9Z" />
    </svg>
  );
}

export default function VirtualAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasInitialized, setHasInitialized] = useState(false);
  const [step, setStep] = useState<ConversationStep>('ask_name');
  const [greeting, setGreeting] = useState<'Bom dia' | 'Boa tarde' | 'Boa noite'>('Bom dia');
  const [userName, setUserName] = useState('');
  const [selectedAreas, setSelectedAreas] = useState<string[]>([]);
  const [areaError, setAreaError] = useState('');
  const [details, setDetails] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [inputError, setInputError] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const appendMessage = (sender: 'assistant' | 'user', text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, sender, text },
    ]);
  };

  useEffect(() => {
    if (isOpen && !hasInitialized) {
      const localGreeting = getGreetingByHour(new Date().getHours());
      setGreeting(localGreeting);
      setMessages([
        {
          id: 'welcome-1',
          sender: 'assistant',
          text: `${localGreeting}! Sou ${OFFICE_INFO.assistantName}, atendente virtual da ${OFFICE_INFO.fullName}.`,
        },
        {
          id: 'welcome-2',
          sender: 'assistant',
          text: 'Para começarmos, como posso lhe chamar? Por favor, informe seu nome.',
        },
      ]);
      setHasInitialized(true);
    }
  }, [isOpen, hasInitialized]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, step]);

  useEffect(() => {
    if (!isOpen) return;
    if (step === 'ask_name' || step === 'ask_details') {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, step]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim();
    if (cleaned.length < 2) {
      setInputError('Por favor, informe seu nome para continuarmos.');
      return;
    }
    setInputError('');
    setUserName(cleaned);
    setInputValue('');
    appendMessage('user', cleaned);
    setStep('ask_area');
    setAreaError('');
    appendMessage(
      'assistant',
      `Prazer em falar com você, ${cleaned}. Você pode selecionar uma ou mais áreas do Direito ou serviços abaixo e clicar em enviar para continuar:`
    );
  };

  const handleToggleArea = (area: string) => {
    setAreaError('');
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
    );
  };

  const handleConfirmAreas = () => {
    if (selectedAreas.length === 0) {
      setAreaError('Selecione ao menos uma área ou serviço para continuar.');
      return;
    }
    setAreaError('');
    appendMessage('user', selectedAreas.join(', '));
    setStep('ask_details');
    setInputValue(details);
    setInputError('');
    appendMessage(
      'assistant',
      `${userName}, existe mais alguma coisa que você queira falar ou acrescentar?`
    );
  };

  const finishDetailsStep = (cleanedDetails: string) => {
    setDetails(cleanedDetails);
    setInputValue('');
    setInputError('');

    appendMessage('user', cleanedDetails || 'Não tenho mais detalhes no momento.');
    setStep('summary');
    appendMessage(
      'assistant',
      `${userName}, confira o resumo das informações antes de encaminharmos ao nosso WhatsApp:`
    );
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    finishDetailsStep(inputValue.trim());
  };

  const handleSkipDetails = () => {
    finishDetailsStep('');
  };

  const handleCorrectInfo = () => {
    setWhatsappUrl(null);
    setInputValue(userName);
    setInputError('');
    setAreaError('');
    appendMessage(
      'assistant',
      `Sem problemas, ${userName}. Vamos ajustar suas informações. Qual nome deseja registrar?`
    );
    setStep('ask_name');
  };

  const handleConfirmWhatsApp = () => {
    const url = buildAssistantWhatsAppUrl({
      name: userName,
      areas: selectedAreas,
      details,
      greeting,
    });
    setWhatsappUrl(url);
    setStep('sent');
    appendMessage(
      'assistant',
      `Perfeito, ${userName}! Seu atendimento foi preparado e redirecionado para o nosso WhatsApp.`
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const selectionCountLabel =
    selectedAreas.length === 0
      ? 'Nenhuma selecionada'
      : selectedAreas.length === 1
      ? '1 selecionada'
      : `${selectedAreas.length} selecionadas`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          aria-label={`Atendimento virtual com ${OFFICE_INFO.assistantName} — ${OFFICE_INFO.fullName}`}
          className="assistant-panel-enter mb-3.5 flex h-[min(620px,calc(100vh-110px))] w-[min(400px,calc(100vw-32px))] flex-col overflow-hidden rounded-sm border border-gold/45 bg-[#0B0B0D] shadow-[0_28px_80px_rgba(0,0,0,0.9)]"
        >
          {/* Cabeçalho da MarIA */}
          <header className="flex items-center justify-between border-b border-bronze/35 bg-charcoal px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-sm border border-bronze/45 bg-obsidian p-1.5">
                <img
                  src={BRAND_ASSETS.monogram}
                  alt="Prime — Advogados Associados"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold leading-none text-ivory">
                  {OFFICE_INFO.assistantName}
                </h2>
                <p className="mt-1 text-[11px] tracking-[0.06em] text-gold">
                  Atendimento Virtual · PRIME
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={`Fechar atendimento com ${OFFICE_INFO.assistantName}`}
              className="flex h-9 w-9 items-center justify-center rounded-sm border border-transparent text-warm-gray transition-colors hover:border-bronze/40 hover:text-champagne"
            >
              <X className="h-5 w-5" />
            </button>
          </header>

          {/* Área de mensagens */}
          <div
            className="flex-1 space-y-3.5 overflow-y-auto px-4 py-5"
            aria-live="polite"
            aria-label="Histórico da conversa"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-msg-enter flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-sm px-4 py-2.5 text-[13.5px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'border border-gold/45 bg-gold/18 text-ivory'
                      : 'border border-bronze/25 bg-charcoal text-ivory/92'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Seleção múltipla de áreas do Direito / serviços */}
            {step === 'ask_area' && (
              <div className="chat-msg-enter space-y-2 pt-1">
                {SERVICE_OPTIONS.map((option) => {
                  const isSelected = selectedAreas.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleArea(option)}
                      className={`flex w-full items-center justify-between gap-3 rounded-sm border px-3.5 py-2.5 text-left text-[13px] font-medium transition-all duration-200 ${
                        isSelected
                          ? 'border-champagne bg-gold/15 text-champagne'
                          : 'border-bronze/40 bg-obsidian-soft text-ivory/90 hover:border-gold/70 hover:bg-gold/8 hover:text-champagne'
                      }`}
                    >
                      <span>{option}</span>
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border transition-colors ${
                          isSelected
                            ? 'border-champagne bg-gold text-obsidian'
                            : 'border-bronze/60 bg-obsidian'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                    </button>
                  );
                })}

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-[11px] text-warm-gray tabular-figures">
                    <span>{selectionCountLabel}</span>
                    {selectedAreas.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAreas([])}
                        className="text-warm-gray underline underline-offset-2 transition-colors hover:text-champagne"
                      >
                        Limpar seleção
                      </button>
                    )}
                  </div>

                  {areaError && (
                    <p role="alert" className="text-xs text-champagne">
                      {areaError}
                    </p>
                  )}

                  <button
                    type="button"
                    onClick={handleConfirmAreas}
                    className="btn-gold-primary flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-[13px] font-semibold"
                  >
                    <span>Enviar serviços e continuar</span>
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {/* Resumo organizado */}
            {step === 'summary' && (
              <div className="chat-msg-enter space-y-4 rounded-sm border border-gold/40 bg-charcoal p-4">
                <dl className="space-y-3 text-[13px]">
                  <div className="border-b border-bronze/20 pb-2.5">
                    <dt className="text-[11px] font-medium tracking-[0.12em] text-gold uppercase">
                      Nome
                    </dt>
                    <dd className="mt-0.5 text-ivory">{userName}</dd>
                  </div>

                  <div className="border-b border-bronze/20 pb-2.5">
                    <dt className="text-[11px] font-medium tracking-[0.12em] text-gold uppercase">
                      {selectedAreas.length > 1
                        ? 'Áreas / Serviços Selecionados'
                        : 'Área Selecionada'}
                    </dt>
                    <dd className="mt-1 space-y-1 text-ivory">
                      {selectedAreas.map((area) => (
                        <div key={area} className="flex items-start gap-2">
                          <span aria-hidden="true" className="text-gold">
                            ·
                          </span>
                          <span>{area}</span>
                        </div>
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-medium tracking-[0.12em] text-gold uppercase">
                      Detalhes Adicionais
                    </dt>
                    <dd className="mt-0.5 whitespace-pre-wrap text-ivory/88">
                      {details || 'Não informou detalhes adicionais.'}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleConfirmWhatsApp}
                    className="btn-gold-primary flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Confirmar e enviar pelo WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCorrectInfo}
                    className="btn-gold-outline flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-[13px] font-medium"
                  >
                    <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Corrigir informações</span>
                  </button>
                </div>
              </div>
            )}

            {/* Estado enviado */}
            {step === 'sent' && whatsappUrl && (
              <div className="chat-msg-enter space-y-2.5 rounded-sm border border-gold/40 bg-charcoal p-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-primary flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[13px] font-semibold"
                >
                  <span>Abrir WhatsApp agora</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCorrectInfo}
                  className="btn-gold-outline flex min-h-[40px] w-full items-center justify-center gap-2 rounded-sm px-4 py-2 text-xs font-medium"
                >
                  <span>Editar informações</span>
                </button>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Entrada de nome */}
          {step === 'ask_name' && (
            <form
              onSubmit={handleNameSubmit}
              className="border-t border-bronze/30 bg-charcoal px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={(el) => {
                    inputRef.current = el;
                  }}
                  type="text"
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (inputError) setInputError('');
                  }}
                  placeholder="Digite seu nome..."
                  aria-label="Seu nome"
                  className="min-h-[42px] flex-1 rounded-sm border border-bronze/40 bg-obsidian-soft px-3.5 py-2 text-sm text-ivory placeholder:text-warm-gray/55 focus:border-champagne focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Enviar nome"
                  className="btn-gold-primary flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {inputError && (
                <p role="alert" className="mt-1.5 text-xs text-champagne">
                  {inputError}
                </p>
              )}
            </form>
          )}

          {/* Entrada de detalhes adicionais */}
          {step === 'ask_details' && (
            <form
              onSubmit={handleDetailsSubmit}
              className="space-y-2.5 border-t border-bronze/30 bg-charcoal px-4 py-3"
            >
              <textarea
                ref={(el) => {
                  inputRef.current = el;
                }}
                rows={2}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleDetailsSubmit(e);
                  }
                }}
                placeholder="Escreva os detalhes adicionais..."
                aria-label="Detalhes adicionais"
                className="w-full resize-none rounded-sm border border-bronze/40 bg-obsidian-soft px-3.5 py-2 text-sm text-ivory placeholder:text-warm-gray/55 focus:border-champagne focus:outline-none"
              />

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleSkipDetails}
                  className="text-xs font-medium text-warm-gray underline underline-offset-4 transition-colors hover:text-champagne"
                >
                  Pular
                </button>

                <button
                  type="submit"
                  className="btn-gold-primary inline-flex min-h-[36px] items-center gap-1.5 rounded-sm px-4 py-1 text-xs font-semibold whitespace-nowrap"
                >
                  <span>Continuar</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      {/* Botão gatilho circular minimalista — apenas ícone do WhatsApp na paleta do site */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? `Minimizar atendimento com ${OFFICE_INFO.assistantName}`
            : `Abrir atendimento com ${OFFICE_INFO.assistantName} pelo WhatsApp`
        }
        className="flex h-14 w-14 items-center justify-center rounded-full border border-gold bg-[#0B0B0D] text-gold shadow-[0_12px_32px_rgba(0,0,0,0.8)] transition-all duration-300 hover:scale-105 hover:border-champagne hover:text-champagne hover:shadow-[0_14px_38px_rgba(212,168,67,0.28)] sm:h-[60px] sm:w-[60px]"
      >
        {isOpen ? <X className="h-6 w-6" /> : <WhatsAppIcon className="h-7 w-7" />}
      </button>
    </div>
  );
}
