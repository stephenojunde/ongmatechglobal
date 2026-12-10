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

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Solar & Energy' | 'Electrical & Technical' | 'Smart Home' | 'Construction';
  image: string;
  alt: string;
  location: string;
  scope: string;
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

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'solar-panel-installation',
    title: 'Solar Panel Installation',
    subtitle: 'Professional rooftop installations',
    category: 'Solar & Energy',
    image: '/images/gallery-solar-rooftop.jpg',
    alt: 'Solar Panel Installation',
    location: 'Lagos Mainland',
    scope: '10kVA Hybrid Solar & Inverter Array with Roof Mounting',
  },
  {
    id: 'electrical-works',
    title: 'Electrical Works',
    subtitle: 'Expert wiring and installations',
    category: 'Electrical & Technical',
    image: '/images/gallery-electrical.jpg',
    alt: 'Electrical Installation',
    location: 'Ikeja Commercial Hub',
    scope: 'Three-Phase Distribution Board & Conduit Wiring',
  },
  {
    id: 'smart-home-automation',
    title: 'Smart Home Automation',
    subtitle: 'Modern automation systems',
    category: 'Smart Home',
    image: '/images/gallery-smart-home.jpg',
    alt: 'Smart Home Technology',
    location: 'Lekki Phase 1',
    scope: 'Full-Home Smart Lighting, Climate, Security & Access Control',
  },
  {
    id: 'building-construction',
    title: 'Building Construction',
    subtitle: 'Quality construction services',
    category: 'Construction',
    image: '/images/gallery-construction.jpg',
    alt: 'Construction Work',
    location: 'Alimosho Residential Estate',
    scope: 'Structural Framing, Formwork & Reinforced Concrete Works',
  },
  {
    id: 'technical-installations',
    title: 'Technical Installations',
    subtitle: 'Precise electrical work',
    category: 'Electrical & Technical',
    image: '/images/gallery-technical.jpg',
    alt: 'Electrical Installation',
    location: 'Victoria Island',
    scope: 'ELV Structured Cabling, Fire Alarm & Industrial Switchgear',
  },
  {
    id: 'solar-systems',
    title: 'Solar Systems',
    subtitle: 'Renewable energy solutions',
    category: 'Solar & Energy',
    image: '/images/gallery-solar-systems.jpg',
    alt: 'Solar Installation',
    location: 'Magodo GRA',
    scope: 'High-Efficiency Monocrystalline Rooftop Solar Array',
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
    ],
  };
}

