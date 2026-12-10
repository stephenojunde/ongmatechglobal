import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SERVICES,
  GALLERY_ITEMS,
  WHY_CHOOSE_US,
  HERO_STATS,
  TESTIMONIALS,
  FAQ_ITEMS,
  filterGalleryItems,
  calculateProjectEstimate,
  validateProjectInquiry,
  buildWhatsAppInquiryUrl,
  buildStructuredDataJsonLd,
} from './site-data';

test('site catalog includes all 7 construction and engineering services', () => {
  assert.equal(SERVICES.length, 7);
  assert.equal(SERVICES[0].title, 'Building Construction');
  assert.equal(SERVICES[6].title, 'Plumbing Services');
});

test('hero stats, testimonials, FAQs, and distinct gallery items match specification', () => {
  assert.equal(HERO_STATS.length, 4);
  assert.equal(WHY_CHOOSE_US.length, 6);
  assert.equal(GALLERY_ITEMS.length, 6);
  assert.equal(TESTIMONIALS.length, 3);
  assert.equal(FAQ_ITEMS.length, 5);

  // Verify all 6 gallery images are distinct paths
  const uniqueImages = new Set(GALLERY_ITEMS.map((item) => item.image));
  assert.equal(uniqueImages.size, 6);
});

test('filterGalleryItems returns all items for All and filters by category', () => {
  assert.equal(filterGalleryItems(GALLERY_ITEMS, 'All').length, 6);
  const solar = filterGalleryItems(GALLERY_ITEMS, 'Solar & Electrical');
  assert.equal(solar.length, 2);
  assert.ok(solar.every((item) => item.category === 'Solar & Electrical'));

  const construction = filterGalleryItems(GALLERY_ITEMS, 'Construction');
  assert.equal(construction.length, 2);
});

test('calculateProjectEstimate scales budget accurately by property size and tier', () => {
  const flatStandard = calculateProjectEstimate({
    service: 'Electrical & Technical Works',
    propertyScale: '2-3 Bedroom Flat',
    tier: 'Standard',
  });
  const duplexPremium = calculateProjectEstimate({
    service: 'Electrical & Technical Works',
    propertyScale: '4-5 Bedroom Duplex',
    tier: 'Premium',
  });

  assert.ok(flatStandard.minNaira > 0);
  assert.ok(duplexPremium.minNaira > flatStandard.minNaira);
  assert.ok(duplexPremium.formattedRange.includes('₦'));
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

test('buildStructuredDataJsonLd returns valid Schema.org JSON-LD graph including FAQPage', () => {
  const jsonLd = buildStructuredDataJsonLd('https://example.com/');
  assert.equal(jsonLd['@context'], 'https://schema.org');
  assert.equal(jsonLd['@graph'].length, 3);
  const faqNode = jsonLd['@graph'][2] as {
    '@type': string;
    mainEntity: unknown[];
  };
  assert.equal(faqNode['@type'], 'FAQPage');
  assert.equal(faqNode.mainEntity.length, 5);
});
