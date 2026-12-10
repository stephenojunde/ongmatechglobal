export interface HeroStat {
  value: string;
  label: string;
}

export interface ExcellencePillar {
  id: string;
  title: string;
  description: string;
  iconName: 'circle-check' | 'zap' | 'sparkles';
  gradientClass: string;
}

export interface ServiceCategory {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  iconName:
    | 'building-2'
    | 'wrench'
    | 'zap'
    | 'house'
    | 'radio'
    | 'hammer'
    | 'droplet';
  iconBgGradient: string;
  cardHoverGradient: string;
  titleHoverColor: string;
  chevronColor: string;
  contactIconBg: string;
  contactIconText: string;
  items: string[];
  colSpanClass?: string;
}

export type GalleryCategoryFilter =
  | 'All'
  | 'Construction'
  | 'Solar & Electrical'
  | 'Smart Home'
  | 'Metal & Plumbing';

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategoryFilter, 'All'>;
  image: string;
  alt: string;
  location: string;
  timeline: string;
  scope: string;
  deliverableMetric: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | 'building-2'
    | 'circle-check'
    | 'zap'
    | 'chevron-right'
    | 'house'
    | 'radio';
  iconBgGradient: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  role: string;
  organization: string;
  location: string;
  projectDelivered: string;
  outcomeMetric: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type EstimatorServiceKey =
  | 'Building Construction'
  | 'Renovation & Finishing'
  | 'Electrical & Technical Works'
  | 'Smart Home & Automation'
  | 'ELV Systems Installation'
  | 'Metal & Fabrication Works'
  | 'Plumbing Services';

export type EstimatorPropertyScale =
  | '2-3 Bedroom Flat'
  | '4-5 Bedroom Duplex'
  | 'Commercial Office / Retail'
  | 'Estate / Multi-Unit';

export type EstimatorTier = 'Standard' | 'Premium' | 'Turnkey Executive';

export interface EstimatorInput {
  service: EstimatorServiceKey;
  propertyScale: EstimatorPropertyScale;
  tier: EstimatorTier;
}

export interface EstimatorResult {
  minNaira: number;
  maxNaira: number;
  formattedRange: string;
  estimatedDuration: string;
  recommendedSpec: string;
  summaryText: string;
}

export interface ProjectInquiryInput {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ProjectInquiryInput, string>>;
}

export const CONTACT_INFO = {
  companyName: 'ONGMATECH GLOBAL LTD',
  tagline: 'We Build. We Install. We Deliver Quality.',
  phones: ['07013884157', '09039249866'],
  primaryPhoneTel: 'tel:07013884157',
  secondaryPhoneTel: 'tel:09039249866',
  whatsappNumber: '2347013884157',
  whatsappUrl: 'https://wa.me/2347013884157',
  whatsappQuickChatUrl:
    'https://wa.me/2347013884157?text=' +
    encodeURIComponent(
      'Hello ONGMATECH GLOBAL LTD, I would like to discuss a construction / engineering project.'
    ),
  email: 'ongmatechglobal@gmail.com',
  address: '49 Alimosho Road',
};

export const HERO_STATS: HeroStat[] = [
  { value: '100+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '15+', label: 'Years Experience' },
  { value: '24/7', label: 'Support Available' },
];

export const EXCELLENCE_PILLARS: ExcellencePillar[] = [
  {
    id: 'quality-guaranteed',
    title: 'Quality Guaranteed',
    description: 'Premium materials and expert craftsmanship',
    iconName: 'circle-check',
    gradientClass: 'from-blue-500 to-blue-600',
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description: 'Smart solutions for contemporary living',
    iconName: 'zap',
    gradientClass: 'from-red-500 to-red-600',
  },
  {
    id: 'exceptional-service',
    title: 'Exceptional Service',
    description: 'Dedicated support from start to finish',
    iconName: 'sparkles',
    gradientClass: 'from-green-500 to-green-600',
  },
];

export const SERVICES: ServiceCategory[] = [
  {
    id: 'building-construction',
    title: 'Building Construction',
    shortTitle: 'Building Construction',
    description:
      'Complete construction services for residential, commercial, and estate projects.',
    iconName: 'building-2',
    iconBgGradient: 'from-blue-500 to-blue-600',
    cardHoverGradient: 'from-blue-500/10 to-transparent',
    titleHoverColor: 'group-hover:text-blue-600',
    chevronColor: 'text-blue-600',
    contactIconBg: 'bg-blue-100',
    contactIconText: 'text-blue-600',
    items: [
      'House Construction',
      'Office & Shop Construction',
      'Estate Development',
      'Foundation & Concrete Works',
    ],
  },
  {
    id: 'renovation-finishing',
    title: 'Renovation & Finishing',
    shortTitle: 'Renovation & Finishing',
    description:
      'Upgrade and beautify your property with our premium finishing solutions.',
    iconName: 'wrench',
    iconBgGradient: 'from-purple-500 to-purple-600',
    cardHoverGradient: 'from-purple-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-purple-600',
    chevronColor: 'text-purple-600',
    contactIconBg: 'bg-purple-100',
    contactIconText: 'text-purple-600',
    items: [
      'Interior & Exterior Finishing',
      'POP Ceiling & Screeding',
      'Painting & Decoration',
      'Tiling & Flooring',
    ],
  },
  {
    id: 'electrical-works',
    title: 'Electrical & Technical Works',
    shortTitle: 'Electrical Works',
    description:
      'Safe, modern, and efficient electrical installations for homes and businesses.',
    iconName: 'zap',
    iconBgGradient: 'from-yellow-500 to-orange-500',
    cardHoverGradient: 'from-yellow-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-yellow-600',
    chevronColor: 'text-yellow-600',
    contactIconBg: 'bg-amber-100',
    contactIconText: 'text-amber-600',
    items: [
      'Electrical Wiring & Installations',
      'Solar & Inverter Systems',
      'Smart Home & Automation',
      'CCTV Surveillance Installation',
      'Street & Security Lighting',
    ],
  },
  {
    id: 'smart-home-automation',
    title: 'Smart Home & Automation',
    shortTitle: 'Smart Home Automation',
    description:
      'Experience comfort, security, and convenience with advanced smart solutions.',
    iconName: 'house',
    iconBgGradient: 'from-green-500 to-emerald-600',
    cardHoverGradient: 'from-green-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-green-600',
    chevronColor: 'text-green-600',
    contactIconBg: 'bg-emerald-100',
    contactIconText: 'text-emerald-600',
    items: [
      'Smart Gate Installation',
      'Smart Door Locks Installation',
      'Smart Curtains & Blinds',
      'Smart Living Automation',
      'Smart CCTV & Doorbell',
    ],
  },
  {
    id: 'elv-systems',
    title: 'ELV Systems Installation',
    shortTitle: 'ELV Systems',
    description:
      'Extra Low Voltage systems that enhance security, communication, and control.',
    iconName: 'radio',
    iconBgGradient: 'from-red-500 to-pink-600',
    cardHoverGradient: 'from-red-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-red-600',
    chevronColor: 'text-red-600',
    contactIconBg: 'bg-red-100',
    contactIconText: 'text-red-600',
    items: [
      'Intercom Systems Installation',
      'Fire Alarm Systems',
      'Network & ICT Installation',
      'Ceiling Speakers & Audio Systems',
      'Access Control Systems',
    ],
  },
  {
    id: 'metal-fabrication',
    title: 'Metal & Fabrication Works',
    shortTitle: 'Metal Fabrication',
    description:
      'Strong, durable, and stylish fabrication for residential and commercial properties.',
    iconName: 'hammer',
    iconBgGradient: 'from-gray-600 to-gray-700',
    cardHoverGradient: 'from-gray-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-gray-700',
    chevronColor: 'text-gray-700',
    contactIconBg: 'bg-slate-100',
    contactIconText: 'text-slate-700',
    items: [
      'Gate Fabrication & Installation',
      'Doors & Windows Installation',
      'Railings & Fencing',
      'Carports & Canopies',
    ],
  },
  {
    id: 'plumbing-services',
    title: 'Plumbing Services',
    shortTitle: 'Plumbing Services',
    description:
      'Reliable plumbing solutions for homes, offices, and construction projects.',
    iconName: 'droplet',
    iconBgGradient: 'from-cyan-500 to-blue-500',
    cardHoverGradient: 'from-cyan-500/5 to-transparent',
    titleHoverColor: 'group-hover:text-cyan-600',
    chevronColor: 'text-cyan-600',
    contactIconBg: 'bg-cyan-100',
    contactIconText: 'text-cyan-600',
    colSpanClass: 'md:col-span-2 lg:col-span-1',
    items: [
      'Water Piping Installation',
      'Borehole Connection Services',
      'Bathroom & Kitchen Design',
    ],
  },
];

export const GALLERY_CATEGORIES: GalleryCategoryFilter[] = [
  'All',
  'Construction',
  'Solar & Electrical',
  'Smart Home',
  'Metal & Plumbing',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'duplex-structural-construction',
    title: 'Building Construction',
    subtitle: 'Reinforced concrete duplex framing & slab works',
    category: 'Construction',
    image: '/images/gallery-duplex-construction.jpg',
    alt: 'Two-story residential duplex construction site in Lagos',
    location: 'Alimosho & Lekki Phase 1',
    timeline: 'Completed in 16 Weeks',
    scope:
      'Foundation piling, reinforced concrete columns, first-floor slab formwork, and structural engineering supervision.',
    deliverableMetric: '4-Bedroom Detached Duplex Structure',
  },
  {
    id: 'pop-interior-finishing',
    title: 'Renovation & Finishing',
    subtitle: 'Custom POP suspended ceiling, LED cove lighting & porcelain tiling',
    category: 'Construction',
    image: '/images/gallery-renovation-pop.jpg',
    alt: 'Luxury living room POP ceiling and recessed LED lighting finishing',
    location: 'Ikeja GRA',
    timeline: 'Completed in 4 Weeks',
    scope:
      'Multi-tray POP ceiling installation, wall screeding, warm recessed LED cove lighting, and 1200x600 glazed porcelain flooring.',
    deliverableMetric: 'Full Interior Upgrade & Acoustic Ceiling',
  },
  {
    id: 'solar-panel-installation',
    title: 'Solar Panel Installation',
    subtitle: '10kVA hybrid rooftop solar array & lithium battery bank',
    category: 'Solar & Electrical',
    image: '/images/gallery-solar-rooftop.jpg',
    alt: 'Rooftop solar panel installation by certified technicians',
    location: 'Magodo Phase 2',
    timeline: 'Completed in 3 Days',
    scope:
      '12x 550W monocrystalline panels, 10kVA hybrid inverter, 15kWh LiFePO4 battery storage, and surge protection.',
    deliverableMetric: '24/7 Uninterrupted Power Supply',
  },
  {
    id: 'electrical-distribution-wiring',
    title: 'Electrical & ELV Works',
    subtitle: 'Three-phase distribution, conduit wiring & structured cabling',
    category: 'Solar & Electrical',
    image: '/images/gallery-electrical.jpg',
    alt: 'Electrical engineer terminating industrial wiring cables',
    location: 'Victoria Island',
    timeline: 'Completed in 2 Weeks',
    scope:
      'Complete armoured cable termination, three-phase distribution board balancing, fire alarm loop, and CCTV backbone.',
    deliverableMetric: 'Zero-Fault Certified Load Distribution',
  },
  {
    id: 'smart-gate-access-automation',
    title: 'Smart Home & Gate Automation',
    subtitle: 'Motorized sliding gate, keypad access control & smart intercom',
    category: 'Smart Home',
    image: '/images/gallery-smart-gate.jpg',
    alt: 'Automated black sliding residential gate with smart keypad and video doorbell',
    location: 'Lekki Conservation Road',
    timeline: 'Completed in 5 Days',
    scope:
      'Heavy-duty 1200kg automatic gate motor, mobile app remote opening, biometric keypad, and HD smart video doorbell.',
    deliverableMetric: 'App & Biometric Perimeter Control',
  },
  {
    id: 'custom-metal-fabrication',
    title: 'Metal Fabrication & Carports',
    subtitle: 'Laser-cut steel security gate, balcony railings & carport canopy',
    category: 'Metal & Plumbing',
    image: '/images/gallery-metal-fabrication.jpg',
    alt: 'Custom laser-cut steel gate, modern balcony railings, and steel carport canopy',
    location: 'Akowonjo, Alimosho',
    timeline: 'Completed in 10 Days',
    scope:
      'CNC laser-cut galvanized steel pedestrian and driveway gates, anti-rust powder coating, and polycarbonate steel carport.',
    deliverableMetric: 'Weatherproof Powder-Coated Steelwork',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'crestview-estates',
    clientName: 'Engr. Babatunde Adebayo',
    role: 'Managing Director',
    organization: 'Crestview Property Development',
    location: 'Lekki Phase 1, Lagos',
    projectDelivered: '4-Bedroom Duplex Construction & Smart Home Integration',
    outcomeMetric: 'Delivered 2 weeks ahead of schedule with zero structural rework',
    quote:
      'Before hiring ONGMATECH GLOBAL LTD, we struggled with contractors missing concrete curing timelines and leaving messy conduit wiring. Their engineering team took over our 4-bedroom duplex from foundation to smart home automation and delivered two weeks early with impeccable finishing.',
  },
  {
    id: 'ikeja-solar-renovation',
    clientName: 'Mrs. Funke Oladipo',
    role: 'Principal Partner',
    organization: 'Oladipo Chambers & Residence',
    location: 'Ikeja GRA, Lagos',
    projectDelivered: '10kVA Hybrid Solar System & POP Ceiling Renovation',
    outcomeMetric: 'Cut diesel generator fuel spend by 85% within 30 days',
    quote:
      'We used to spend heavily on diesel every week while dealing with inverter trips. ONGMATECH installed our 10kVA hybrid solar system and redesigned our living room POP ceiling and lighting. Our home now runs 24/7 on clean solar power and looks like a modern showroom.',
  },
  {
    id: 'vi-elv-fabrication',
    clientName: 'Chukwuma Nwachukwu',
    role: 'Head of Facilities',
    organization: 'Apex Commercial Plaza',
    location: 'Victoria Island, Lagos',
    projectDelivered: 'ELV Access Control, CCTV & Motorized Gate Fabrication',
    outcomeMetric: '100% perimeter coverage across 18 commercial units',
    quote:
      'Our plaza needed a complete security and entrance overhaul without disrupting tenants. ONGMATECH fabricated a custom motorized steel gate, wired 24 HD IP cameras, and installed biometric access control on every floor in under ten days.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'coverage-areas',
    question: 'What areas in Lagos and Nigeria do you cover?',
    answer:
      'Our head office is at 49 Alimosho Road, Lagos, and we execute construction, renovation, electrical, solar, smart home, and fabrication projects across all of Lagos (Mainland and Island) as well as Ogun, Oyo, Abuja, and other states in Nigeria.',
  },
  {
    id: 'project-process-boq',
    question: 'How do we get a Bill of Quantities (BOQ) or project quote?',
    answer:
      'You can use our instant estimator in the Contact section below for a ballpark budget, or submit a project request. Our engineers will schedule a site inspection, take accurate measurements, and prepare a transparent, itemized Bill of Quantities (BOQ) before any work begins.',
  },
  {
    id: 'solar-smart-warranty',
    question: 'What warranty comes with your solar, inverter, and smart home installations?',
    answer:
      'We provide a 12-to-24 month workmanship warranty on all electrical, ELV, and smart automation installations, alongside manufacturer warranties of up to 5 years on lithium batteries and hybrid inverters and 25 years on tier-1 monocrystalline solar panels.',
  },
  {
    id: 'retrofit-existing-home',
    question: 'Can you install smart home automation and POP ceilings in an already built house?',
    answer:
      'Yes. Our technicians specialize in clean retrofits for existing homes and offices—installing wireless smart switches, motorized curtains, smart door locks, automated gate motors, and POP ceilings with minimal disruption to your daily routine.',
  },
  {
    id: 'emergency-support',
    question: 'Do you offer 24/7 emergency electrical, plumbing, or security system support?',
    answer:
      'Yes. Our technical response team is available 24/7 via phone (07013884157 / 09039249866) and WhatsApp to resolve urgent electrical faults, inverter/solar issues, access control lockouts, and plumbing emergencies.',
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: 'professional-team',
    title: 'Professional & Reliable Team',
    description: 'Experienced professionals committed to excellence',
    iconName: 'building-2',
    iconBgGradient: 'from-blue-400 to-blue-600',
  },
  {
    id: 'quality-guaranteed',
    title: 'Quality Work Guaranteed',
    description: 'We stand behind every project we deliver',
    iconName: 'circle-check',
    iconBgGradient: 'from-green-400 to-green-600',
  },
  {
    id: 'affordable-pricing',
    title: 'Affordable & Competitive Pricing',
    description: 'Quality service at fair prices',
    iconName: 'zap',
    iconBgGradient: 'from-yellow-400 to-orange-500',
  },
  {
    id: 'fast-delivery',
    title: 'Fast & Efficient Delivery',
    description: 'Projects completed on time, every time',
    iconName: 'chevron-right',
    iconBgGradient: 'from-red-400 to-red-600',
  },
  {
    id: 'customer-satisfaction',
    title: 'Customer Satisfaction Focused',
    description: 'Your satisfaction is our priority',
    iconName: 'house',
    iconBgGradient: 'from-purple-400 to-purple-600',
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description: 'Latest tools and techniques for superior results',
    iconName: 'radio',
    iconBgGradient: 'from-pink-400 to-pink-600',
  },
];

export function filterGalleryItems(
  items: GalleryItem[],
  category: string
): GalleryItem[] {
  if (!category || category === 'All') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

const BASE_SERVICE_COSTS: Record<
  EstimatorServiceKey,
  { min: number; max: number; spec: string; baseWeeks: [number, number] }
> = {
  'Building Construction': {
    min: 18_000_000,
    max: 28_000_000,
    spec: 'Reinforced concrete structure, blockwork, roofing & plastering',
    baseWeeks: [12, 20],
  },
  'Renovation & Finishing': {
    min: 1_800_000,
    max: 3_200_000,
    spec: 'POP ceiling, wall screeding, premium painting & porcelain tiling',
    baseWeeks: [2, 5],
  },
  'Electrical & Technical Works': {
    min: 1_500_000,
    max: 2_800_000,
    spec: 'Hybrid solar & lithium inverter system, conduit wiring & surge protection',
    baseWeeks: [1, 2],
  },
  'Smart Home & Automation': {
    min: 950_000,
    max: 1_900_000,
    spec: 'Smart gate motor, biometric door locks, automated lighting & CCTV',
    baseWeeks: [1, 2],
  },
  'ELV Systems Installation': {
    min: 750_000,
    max: 1_500_000,
    spec: 'IP intercom, fire alarm panel, structured networking & ceiling audio',
    baseWeeks: [1, 2],
  },
  'Metal & Fabrication Works': {
    min: 850_000,
    max: 1_750_000,
    spec: 'Custom steel gate fabrication, staircase/balcony railings & carport canopy',
    baseWeeks: [1, 3],
  },
  'Plumbing Services': {
    min: 650_000,
    max: 1_400_000,
    spec: 'PPR pressure piping, borehole treatment connection & modern sanitary wares',
    baseWeeks: [1, 2],
  },
};

const SCALE_MULTIPLIERS: Record<EstimatorPropertyScale, number> = {
  '2-3 Bedroom Flat': 1.0,
  '4-5 Bedroom Duplex': 1.85,
  'Commercial Office / Retail': 2.4,
  'Estate / Multi-Unit': 4.5,
};

const TIER_MULTIPLIERS: Record<EstimatorTier, number> = {
  Standard: 1.0,
  Premium: 1.35,
  'Turnkey Executive': 1.75,
};

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function calculateProjectEstimate(
  input: EstimatorInput
): EstimatorResult {
  const base =
    BASE_SERVICE_COSTS[input.service] ||
    BASE_SERVICE_COSTS['Building Construction'];
  const scaleMult = SCALE_MULTIPLIERS[input.propertyScale] ?? 1.0;
  const tierMult = TIER_MULTIPLIERS[input.tier] ?? 1.0;

  const minNaira = Math.round((base.min * scaleMult * tierMult) / 50000) * 50000;
  const maxNaira = Math.round((base.max * scaleMult * tierMult) / 50000) * 50000;
  const formattedRange = `${formatNaira(minNaira)} – ${formatNaira(maxNaira)}`;

  const timeFactor = scaleMult > 2 ? 1.5 : scaleMult > 1.2 ? 1.2 : 1.0;
  const minW = Math.max(1, Math.round(base.baseWeeks[0] * timeFactor));
  const maxW = Math.max(minW + 1, Math.round(base.baseWeeks[1] * timeFactor));
  const estimatedDuration =
    minW === 1 && maxW <= 2 ? '3 – 10 Working Days' : `${minW} – ${maxW} Weeks`;

  const summaryText = `${input.service} (${input.propertyScale}, ${input.tier} Tier) — Estimated Budget: ${formattedRange}, Timeline: ${estimatedDuration}.`;

  return {
    minNaira,
    maxNaira,
    formattedRange,
    estimatedDuration,
    recommendedSpec: base.spec,
    summaryText,
  };
}

export function validateProjectInquiry(
  input: ProjectInquiryInput
): ValidationResult {
  const errors: Partial<Record<keyof ProjectInquiryInput, string>> = {};

  const name = (input.fullName || '').trim();
  if (!name || name.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phone = (input.phone || '').trim();
  const phoneDigits = phone.replace(/[^\d+]/g, '');
  if (!phoneDigits || phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  const email = (input.email || '').trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const service = (input.service || '').trim();
  if (!service) {
    errors.service = 'Please select a service category.';
  }

  const message = (input.message || '').trim();
  if (!message || message.length < 10) {
    errors.message =
      'Please provide a brief description of your project (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppInquiryUrl(input: ProjectInquiryInput): string {
  const text = [
    `Hello ${CONTACT_INFO.companyName},`,
    `My name is ${input.fullName.trim()}.`,
    `Service Required: ${input.service.trim()}`,
    `Phone: ${input.phone.trim()}`,
    input.email.trim() ? `Email: ${input.email.trim()}` : '',
    `Project Details: ${input.message.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(
    text
  )}`;
}

export function buildStructuredDataJsonLd(siteUrl: string) {
  const cleanUrl = siteUrl.replace(/\/$/, '');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['GeneralContractor', 'HomeAndConstructionBusiness'],
        '@id': `${cleanUrl}/#organization`,
        name: CONTACT_INFO.companyName,
        slogan: CONTACT_INFO.tagline,
        url: cleanUrl,
        logo: `${cleanUrl}/images/ongmatech-logo.jpeg`,
        image: `${cleanUrl}/images/hero-bg.jpg`,
        description:
          'Professional construction, engineering, electrical, ELV, metal fabrication, plumbing, and smart home automation solutions delivered with quality and excellence.',
        telephone: '+2347013884157',
        email: CONTACT_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: CONTACT_INFO.address,
          addressLocality: 'Alimosho, Lagos',
          addressCountry: 'NG',
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '00:00',
          closes: '23:59',
        },
        sameAs: [CONTACT_INFO.whatsappUrl],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Construction & Engineering Services',
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'Offer',
            position: index + 1,
            itemOffered: {
              '@type': 'Service',
              name: service.title,
              description: service.description,
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${cleanUrl}/#website`,
        url: cleanUrl,
        name: `${CONTACT_INFO.companyName} — Construction & Smart Technology`,
        publisher: {
          '@id': `${cleanUrl}/#organization`,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${cleanUrl}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
