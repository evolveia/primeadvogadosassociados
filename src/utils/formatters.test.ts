import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBrazilPhone,
  isValidBrazilPhone,
  isValidOptionalEmail,
  getGreetingByHour,
  validateContactForm,
  buildContactWhatsAppUrl,
  buildAssistantWhatsAppUrl,
  CONTACT_WHATSAPP_NUMBER,
  ASSISTANT_WHATSAPP_NUMBER,
} from './formatters';

test('formatBrazilPhone masks mobile and landline numbers accurately', () => {
  assert.equal(formatBrazilPhone(''), '');
  assert.equal(formatBrazilPhone('91'), '(91');
  assert.equal(formatBrazilPhone('919817'), '(91) 9817');
  assert.equal(formatBrazilPhone('9198171330'), '(91) 9817-1330');
  assert.equal(formatBrazilPhone('91981713305'), '(91) 98171-3305');
  assert.equal(formatBrazilPhone('919817133059999'), '(91) 98171-3305');
});

test('isValidBrazilPhone accepts 10 or 11 digits only', () => {
  assert.equal(isValidBrazilPhone('(91) 98171-3305'), true);
  assert.equal(isValidBrazilPhone('(91) 3234-5678'), true);
  assert.equal(isValidBrazilPhone('(91) 9817-123'), false);
  assert.equal(isValidBrazilPhone(''), false);
});

test('isValidOptionalEmail treats empty as valid and checks format when provided', () => {
  assert.equal(isValidOptionalEmail(''), true);
  assert.equal(isValidOptionalEmail('   '), true);
  assert.equal(isValidOptionalEmail('cliente@exemplo.com.br'), true);
  assert.equal(isValidOptionalEmail('invalido'), false);
  assert.equal(isValidOptionalEmail('sem@dominio'), false);
});

test('getGreetingByHour follows exact local time boundaries', () => {
  assert.equal(getGreetingByHour(0), 'Boa noite');
  assert.equal(getGreetingByHour(4), 'Boa noite');
  assert.equal(getGreetingByHour(5), 'Bom dia');
  assert.equal(getGreetingByHour(11), 'Bom dia');
  assert.equal(getGreetingByHour(12), 'Boa tarde');
  assert.equal(getGreetingByHour(17), 'Boa tarde');
  assert.equal(getGreetingByHour(18), 'Boa noite');
  assert.equal(getGreetingByHour(23), 'Boa noite');
});

test('validateContactForm allows empty email and flags missing required fields', () => {
  const emptyErrors = validateContactForm({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.phone);
  assert.equal(emptyErrors.email, undefined);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Maria Souza',
    phone: '(91) 99123-4567',
    email: '',
    service: 'Direito Previdenciário',
    message: 'Preciso de orientação sobre aposentadoria por tempo de contribuição.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildContactWhatsAppUrl uses exact contact WhatsApp number 5591996156672', () => {
  const url = buildContactWhatsAppUrl({
    name: 'João Silva',
    phone: '(91) 98888-7777',
    email: '',
    service: 'Direito Trabalhista',
    message: 'Gostaria de agendar consulta sobre rescisão contratual.',
  });
  assert.ok(url.startsWith(`https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=`));
  assert.equal(CONTACT_WHATSAPP_NUMBER, '5591996156672');
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /João Silva/);
  assert.match(decoded, /Direito Trabalhista/);
  assert.doesNotMatch(decoded, /\*E-mail:\*/);
});

test('buildAssistantWhatsAppUrl uses 5591996156672 and includes MarIA and multiple areas', () => {
  const url = buildAssistantWhatsAppUrl({
    name: 'Carlos Eduardo',
    areas: ['Direito Trabalhista', 'Direito Previdenciário'],
    details: 'Acompanhamento de rescisão e tempo de contribuição.',
    greeting: 'Boa tarde',
  });
  assert.ok(url.startsWith(`https://wa.me/${ASSISTANT_WHATSAPP_NUMBER}?text=`));
  assert.equal(ASSISTANT_WHATSAPP_NUMBER, '5591996156672');
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Boa tarde/);
  assert.match(decoded, /MarIA/);
  assert.match(decoded, /Carlos Eduardo/);
  assert.match(decoded, /Direito Trabalhista/);
  assert.match(decoded, /Direito Previdenciário/);
  assert.match(decoded, /Acompanhamento de rescisão/);
});
