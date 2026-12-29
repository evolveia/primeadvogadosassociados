export const CONTACT_WHATSAPP_NUMBER = '5591996156672';
export const ASSISTANT_WHATSAPP_NUMBER = '5591996156672';

/**
 * Formata um número de telefone brasileiro enquanto o usuário digita.
 * Suporta fixo (10 dígitos) e celular/WhatsApp (11 dígitos).
 */
export function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidBrazilPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11;
}

export function isValidOptionalEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Retorna a saudação conforme a hora local:
 * - Bom dia: 5h às 11h59
 * - Boa tarde: 12h às 17h59
 * - Boa noite: 18h às 4h59
 */
export function getGreetingByHour(hour: number): 'Bom dia' | 'Boa tarde' | 'Boa noite' {
  const normalized = ((Math.floor(hour) % 24) + 24) % 24;
  if (normalized >= 5 && normalized <= 11) {
    return 'Bom dia';
  }
  if (normalized >= 12 && normalized <= 17) {
    return 'Boa tarde';
  }
  return 'Boa noite';
}

export interface ContactFormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Informe seu nome completo.';
  }
  if (!isValidBrazilPhone(values.phone)) {
    errors.phone = 'Informe um telefone ou WhatsApp válido com DDD.';
  }
  if (!isValidOptionalEmail(values.email)) {
    errors.email = 'Informe um e-mail válido ou deixe o campo em branco.';
  }
  if (!values.service.trim()) {
    errors.service = 'Selecione a área do Direito ou serviço desejado.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Descreva brevemente sua demanda (mínimo de 10 caracteres).';
  }
  return errors;
}

export function buildContactWhatsAppUrl(values: ContactFormValues): string {
  const lines = [
    'Olá, gostaria de solicitar atendimento jurídico junto ao escritório Prime — Advogados Associados.',
    '',
    `*Nome:* ${values.name.trim()}`,
    `*Telefone / WhatsApp:* ${values.phone.trim()}`,
  ];

  if (values.email.trim()) {
    lines.push(`*E-mail:* ${values.email.trim()}`);
  }

  lines.push(`*Área / Serviço:* ${values.service.trim()}`);
  lines.push('');
  lines.push('*Assunto / Mensagem:*');
  lines.push(values.message.trim());

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encoded}`;
}

export interface AssistantSummaryData {
  name: string;
  areas: string[];
  details: string;
  greeting?: string;
}

export function buildAssistantWhatsAppUrl(data: AssistantSummaryData): string {
  const greetingPrefix = data.greeting ? `${data.greeting}, ` : 'Olá, ';
  const detailsText = data.details.trim() || 'Não informou detalhes adicionais.';
  const areasList = data.areas.filter((item) => item.trim().length > 0);
  const areasLabel = areasList.length > 1 ? '*Áreas de interesse:*' : '*Área de interesse:*';
  const areasValue =
    areasList.length > 1
      ? areasList.map((a) => `• ${a}`).join('\n')
      : areasList[0] ?? 'Não informada';

  const lines = [
    `${greetingPrefix}venho pelo atendimento virtual com MarIA no site Prime — Advogados Associados.`,
    '',
    `*Nome:* ${data.name.trim()}`,
    areasList.length > 1 ? `${areasLabel}\n${areasValue}` : `${areasLabel} ${areasValue}`,
    `*Detalhes adicionais:* ${detailsText}`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${ASSISTANT_WHATSAPP_NUMBER}?text=${encoded}`;
}
