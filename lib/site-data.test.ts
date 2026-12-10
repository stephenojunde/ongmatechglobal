import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICES,
  GALLERY_ITEMS,
  WHY_CHOOSE_US,
  HERO_STATS,
  filterGalleryItems,
  validateProjectInquiry,
  buildWhatsAppInquiryUrl,
  buildStructuredDataJsonLd,
} from './site-data';

test('site catalog includes all 7 construction and engineering services', () => {
  assert.equal(SERVICES.length, 7);
  assert.equal(SERVICES[0].title, 'Building Construction');
  assert.equal(SERVICES[6].title, 'Plumbing Services');
});

test('hero stats and why-choose-us items match specification', () => {
  assert.equal(HERO_STATS.length, 4);
  assert.equal(WHY_CHOOSE_US.length, 6);
  assert.equal(GALLERY_ITEMS.length, 6);
});

test('filterGalleryItems returns all items for All and filters by category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, 6);
  const solar = filterGalleryItems(GALLERY_ITEMS, 'Solar & Energy');
  assert.equal(solar.length, 2);
  assert.ok(solar.every((item) => item.category === 'Solar & Energy'));
});

test('validateProjectInquiry rejects empty or invalid fields and accepts valid input', () => {
  const invalidResult = validateProjectInquiry({
    fullName: '',
    phone: '123',
    email: 'not-an-email',
    service: '',
    message: 'short',
  });
  assert.equal(invalidResult.valid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.phone);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.service);
  assert.ok(invalidResult.errors.message);

  const validResult = validateProjectInquiry({
    fullName: 'Adebayo Ogunlesi',
    phone: '08031234567',
    email: 'adebayo@example.com',
    service: 'Building Construction',
    message: 'We need a 4-bedroom duplex construction in Lekki Phase 1.',
  });
  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('buildWhatsAppInquiryUrl generates a properly encoded wa.me URL', () => {
  const url = buildWhatsAppInquiryUrl({
    fullName: 'Adebayo Ogunlesi',
    phone: '08031234567',
    email: 'adebayo@example.com',
    service: 'Solar & Inverter Systems',
    message: 'Looking for a 10kVA solar installation.',
  });
  assert.ok(url.startsWith('https://wa.me/2347013884157?text='));
  assert.ok(url.includes(encodeURIComponent('Adebayo Ogunlesi')));
});

test('buildStructuredDataJsonLd returns valid Schema.org JSON-LD graph with all 7 services', () => {
  const jsonLd = buildStructuredDataJsonLd('https://example.com/');
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.equal(jsonLd['@graph'].length, 2);
  const org = jsonLd['@graph'][0] as {
    name: string;
    hasOfferCatalog: { itemListElement: unknown[] };
  };
  assert.equal(org.name, 'ONGMATECH GLOBAL LTD');
  assert.equal(org.hasOfferCatalog.itemListElement.length, 7);
});

