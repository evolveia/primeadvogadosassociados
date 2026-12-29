import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_SITE_URL, normalizeSiteUrl, resolveSiteUrl } from './siteUrl';

test('normalizeSiteUrl strips trailing slashes and prepends https when scheme is missing', () => {
  assert.equal(normalizeSiteUrl(''), '');
  assert.equal(normalizeSiteUrl('   '), '');
  assert.equal(normalizeSiteUrl('primeadvogados.vercel.app'), 'https://primeadvogados.vercel.app');
  assert.equal(normalizeSiteUrl('primeadvogados.vercel.app///'), 'https://primeadvogados.vercel.app');
  assert.equal(
    normalizeSiteUrl('https://www.primeadvogados.adv.br/'),
    'https://www.primeadvogados.adv.br'
  );
  assert.equal(normalizeSiteUrl('http://localhost:3000/'), 'http://localhost:3000');
});

test('resolveSiteUrl prioritizes explicit domain, APP_URL, Vercel production URL, and Vercel deployment URL', () => {
  assert.equal(resolveSiteUrl({}), DEFAULT_SITE_URL);

  assert.equal(
    resolveSiteUrl({
      VERCEL_URL: 'preview-123.vercel.app',
    }),
    'https://preview-123.vercel.app'
  );

  assert.equal(
    resolveSiteUrl({
      VERCEL_PROJECT_PRODUCTION_URL: 'primeadvogados.vercel.app',
      VERCEL_URL: 'preview-123.vercel.app',
    }),
    'https://primeadvogados.vercel.app'
  );

  assert.equal(
    resolveSiteUrl({
      APP_URL: 'https://custom-host.example.com/',
      VERCEL_PROJECT_PRODUCTION_URL: 'primeadvogados.vercel.app',
    }),
    'https://custom-host.example.com'
  );

  assert.equal(
    resolveSiteUrl({
      VITE_SITE_URL: 'https://www.primeadvogados.adv.br',
      APP_URL: 'https://custom-host.example.com/',
      VERCEL_PROJECT_PRODUCTION_URL: 'primeadvogados.vercel.app',
    }),
    'https://www.primeadvogados.adv.br'
  );

  assert.equal(
    resolveSiteUrl({
      SITE_URL: 'primeadvogados.adv.br/',
      VITE_SITE_URL: 'https://other.example.com',
    }),
    'https://primeadvogados.adv.br'
  );
});
