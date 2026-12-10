'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2,
  Wrench,
  Zap,
  House,
  Radio,
  Hammer,
  Droplet,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Star,
  CircleCheck,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Send,
  MessageCircle,
  Quote,
  HelpCircle,
} from 'lucide-react';
import {
  CONTACT_INFO,
  HERO_STATS,
  EXCELLENCE_PILLARS,
  SERVICES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  GalleryCategoryFilter,
  filterGalleryItems,
  WHY_CHOOSE_US,
  TESTIMONIALS,
  FAQ_ITEMS,
  ProjectInquiryInput,
} from '@/lib/site-data';
import ProjectInquiryModal from './ProjectInquiryModal';
import GalleryLightboxModal from './GalleryLightboxModal';
import InlineEstimatorAndQuoteCard from './InlineEstimatorAndQuoteCard';

function renderServiceIcon(
  iconName:
    | 'building-2'
    | 'wrench'
    | 'zap'
    | 'house'
    | 'radio'
    | 'hammer'
    | 'droplet'
    | 'circle-check'
    | 'sparkles'
    | 'chevron-right',
  className: string
) {
  switch (iconName) {
    case 'building-2':
      return <Building2 className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'house':
      return <House className={className} />;
    case 'radio':
      return <Radio className={className} />;
    case 'hammer':
      return <Hammer className={className} />;
    case 'droplet':
      return <Droplet className={className} />;
    case 'circle-check':
      return <CircleCheck className={className} />;
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'chevron-right':
      return <ChevronRight className={className} />;
  }
}

export default function OngmatechWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(
    'Building Construction'
  );
  const [activeGalleryCategory, setActiveGalleryCategory] =
    useState<GalleryCategoryFilter>('All');
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [activePolicyModal, setActivePolicyModal] = useState<
    'privacy' | 'terms' | null
  >(null);
  const [recentInquiries, setRecentInquiries] = useState<
    Array<ProjectInquiryInput & { id: string }>
  >([]);

  const filteredGallery = filterGalleryItems(
    GALLERY_ITEMS,
    activeGalleryCategory
  );

  const activeLightboxIndex =
    activeLightboxId !== null
      ? GALLERY_ITEMS.findIndex((g) => g.id === activeLightboxId)
      : -1;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const openInquiryForService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setInquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 scroll-smooth">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-xl border-b border-slate-200/60 shadow-lg shadow-black/5">
        <nav
          className="container mx-auto px-4 sm:px-6 lg:px-8"
          aria-label="Primary Navigation"
        >
          <div className="flex items-center justify-between gap-8 h-24">
            <motion.a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <Image
                src="/images/ongmatech-logo.jpeg"
                alt="ONGMATECH GLOBAL LTD"
                width={82}
                height={68}
                priority
                referrerPolicy="no-referrer"
                style={{ width: 'auto' }}
                className="h-[68px] w-auto object-contain"
              />
            </motion.a>

            <div className="hidden md:flex items-center gap-8">
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="text-slate-700 hover:text-slate-950 font-medium transition-all hover:scale-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gallery')}
                className="text-slate-700 hover:text-slate-950 font-medium transition-all hover:scale-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('why-us')}
                className="text-slate-700 hover:text-slate-950 font-medium transition-all hover:scale-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Why Us
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('testimonials')}
                className="text-slate-700 hover:text-slate-950 font-medium transition-all hover:scale-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="text-slate-700 hover:text-slate-950 font-medium transition-all hover:scale-105 whitespace-nowrap shrink-0 cursor-pointer"
              >
                FAQ
              </button>
            </div>

            <div className="hidden md:flex items-center shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium px-8 py-3 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2.5 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-800" />
              ) : (
                <Menu className="w-6 h-6 text-slate-800" />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 space-y-2 border-t border-slate-100"
            >
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="block w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('gallery')}
                className="block w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                Gallery
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('why-us')}
                className="block w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                Why Us
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('testimonials')}
                className="block w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                Reviews
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('faq')}
                className="block w-full text-left px-4 py-3 text-slate-800 hover:bg-slate-100 rounded-lg font-medium transition-colors"
              >
                FAQ
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg"
              >
                Contact Us
              </button>
            </motion.div>
          )}
        </nav>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: "url('/images/hero-bg.jpg')",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-800/90 to-blue-900/70" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/25" />
          </div>

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"
            />
            <motion.div
              animate={{
                scale: [1.2, 1, 1.2],
                opacity: [0.1, 0.15, 0.1],
              }}
              transition={{ duration: 10, repeat: Infinity }}
              className="absolute bottom-20 left-20 w-96 h-96 bg-red-500 rounded-full blur-3xl"
            />
          </div>

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
            <div className="max-w-4xl">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/30 rounded-full px-4 py-2 sm:px-6 sm:py-3 mb-6 shadow-lg shadow-black/10">
                  <Sparkles className="w-4 h-4 text-yellow-400 shrink-0" />
                  <span className="text-xs sm:text-sm text-white font-medium whitespace-nowrap">
                    Professional Construction &amp; Smart Technology
                  </span>
                </div>

                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight tracking-tight">
                  Building the Future with{' '}
                  <span className="bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
                    Quality &amp; Excellence
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl mb-10 text-white/90 leading-relaxed max-w-2xl">
                  We deliver reliable construction, engineering, and smart
                  technology solutions designed to meet modern standards with
                  unmatched craftsmanship.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToSection('contact')}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold px-10 py-4 rounded-full inline-flex items-center justify-center gap-2 shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Start Your Project</span>
                    <ChevronRight className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToSection('services')}
                    className="bg-white/20 backdrop-blur-xl border-2 border-white/40 text-white font-semibold px-10 py-4 rounded-full inline-flex items-center justify-center gap-2 hover:bg-white/30 transition-all duration-200 shadow-xl shadow-black/10 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Explore Services
                  </motion.button>
                </div>

                {/* 4 Hero Stat Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/30">
                  {HERO_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl shadow-black/10"
                    >
                      <div className="text-4xl font-bold text-white mb-1 tabular-nums">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/75">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Excellence in Every Detail Section */}
        <section className="py-20 sm:py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/60 to-white" />
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-5xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                  <Star className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-600 font-medium">
                    Excellence in Every Detail
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Professional Excellence in Every Project
                </h2>

                <p className="text-xl text-slate-600 leading-relaxed">
                  With a strong commitment to quality craftsmanship and client
                  satisfaction, we transform ideas into durable, functional, and
                  beautiful structures. Whether you&apos;re building from the
                  ground up, upgrading an existing space, or integrating smart
                  technology into your property, our experienced team ensures
                  professional delivery from concept to completion.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mt-16">
                {EXCELLENCE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="text-center bg-white/80 backdrop-blur-md border border-slate-200/70 rounded-2xl p-6 shadow-xl hover:bg-white transition-all duration-200"
                  >
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${pillar.gradientClass} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
                    >
                      {renderServiceIcon(pillar.iconName, 'w-8 h-8 text-white')}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What We Offer / Services Section */}
        <section
          id="services"
          className="scroll-mt-24 py-20 sm:py-32 bg-gradient-to-b from-white to-slate-50/80"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                <Wrench className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-600 font-medium">
                  What We Offer
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Our Construction &amp; Engineering Services
              </h2>

              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Comprehensive solutions for all your building needs with
                cutting-edge technology
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((service) => (
                <motion.div
                  key={service.id}
                  whileHover={{ y: -6, transition: { duration: 0.18 } }}
                  className={`group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-200 border border-slate-100 flex flex-col justify-between ${
                    service.colSpanClass || ''
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.cardHoverGradient} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
                  />
                  <div className="relative">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${service.iconBgGradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-200`}
                    >
                      {renderServiceIcon(
                        service.iconName,
                        'w-8 h-8 text-white'
                      )}
                    </div>

                    <h3
                      className={`text-2xl font-bold text-slate-900 mb-3 ${service.titleHoverColor} transition-colors`}
                    >
                      {service.title}
                    </h3>

                    <p className="text-slate-600 mb-6">{service.description}</p>

                    <ul className="space-y-3">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm text-slate-700"
                        >
                          <ChevronRight
                            className={`w-5 h-5 mt-0.5 flex-shrink-0 ${service.chevronColor}`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative mt-6 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => openInquiryForService(service.title)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    >
                      <span>Inquire About {service.shortTitle}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Improvement 4: Our Work / Gallery Section with Category Filtering & Case Study Details */}
        <section id="gallery" className="scroll-mt-24 py-20 sm:py-32 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-600 font-medium">
                  Our Work
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Excellence in Action
              </h2>

              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Showcasing our commitment to quality and innovation across
                residential and commercial projects
              </p>
            </div>

            {/* Interactive Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 mb-12"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = activeGalleryCategory === cat;
                return (
                  <button
                    type="button"
                    role="tab"
                    key={cat}
                    aria-selected={isActive}
                    onClick={() => setActiveGalleryCategory(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setActiveLightboxId(item.id)}
                  aria-label={`View project details for ${item.title}`}
                  className="relative h-80 rounded-2xl overflow-hidden group bg-slate-900 border border-slate-200/70 shadow-xl text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Permanent measured contrast scrim so case study info is always readable */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-end p-6">
                    <div className="bg-black/45 group-hover:bg-black/60 backdrop-blur-md border border-white/25 rounded-xl p-4 w-full transition-colors">
                      <div className="flex items-center gap-1.5 text-xs text-blue-300 font-medium mb-1">
                        <span>{item.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.timeline}</span>
                      </div>
                      <h3 className="text-white text-lg font-bold mb-0.5">
                        {item.title}
                      </h3>
                      <p className="text-white/85 text-xs leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          id="why-us"
          className="scroll-mt-24 py-20 sm:py-32 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-xl border border-white/40 rounded-full px-6 py-3 mb-4 shadow-xl shadow-black/20">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-white font-medium">
                  Why Choose Us
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-white">
                Excellence You Can Trust
              </h2>

              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                We combine technical expertise with modern technology to deliver
                projects that stand the test of time
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/10 backdrop-blur-xl border border-white/30 rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-200 shadow-xl shadow-black/10"
                >
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${item.iconBgGradient} rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl`}
                  >
                    {renderServiceIcon(item.iconName, 'w-10 h-10 text-white')}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-white">
                    {item.title}
                  </h3>
                  <p className="text-white/75">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Improvement 1: Client Testimonials & Case Study Outcomes Section */}
        <section
          id="testimonials"
          className="scroll-mt-24 py-20 sm:py-32 bg-slate-50/80 border-b border-slate-200/60"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                <Quote className="w-4 h-4 text-blue-600" />
                <span className="text-sm text-blue-600 font-medium">
                  Client Testimonials
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                Trusted by Homeowners &amp; Developers
              </h2>

              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Real feedback and measurable outcomes from residential,
                commercial, and estate clients across Lagos
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-slate-200/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 text-amber-500 mb-4" aria-label="5 out of 5 stars">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    </div>

                    <p className="text-xs font-semibold text-blue-700 mb-3">
                      {t.outcomeMetric}
                    </p>

                    <blockquote className="text-slate-700 text-sm leading-relaxed mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="pt-5 border-t border-slate-100">
                    <div className="font-bold text-slate-900">
                      {t.clientName}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      <span>{t.role}, {t.organization}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{t.location}</span>
                    </div>
                    <div className="text-xs font-medium text-slate-700 mt-2">
                      Project: {t.projectDelivered}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Improvement 5: Frequently Asked Questions (FAQ) Section */}
        <section id="faq" className="scroll-mt-24 py-20 sm:py-28 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-14">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                  <HelpCircle className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-600 font-medium">
                    Frequently Asked Questions
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Answers to Common Project Questions
                </h2>

                <p className="text-lg text-slate-600">
                  Everything you need to know about our site inspections,
                  warranties, coverage areas, and engineering process
                </p>
              </div>

              <div className="space-y-4">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-slate-200/90 bg-slate-50/50 overflow-hidden transition-colors"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() =>
                          setOpenFaqId(isOpen ? '' : faq.id)
                        }
                        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-slate-900 hover:bg-slate-100/80 transition-colors cursor-pointer"
                      >
                        <span className="text-base sm:text-lg">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-blue-600 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Improvement 2: Get In Touch / Contact Section with Embedded Quote Form & Cost Estimator */}
        <section
          id="contact"
          className="scroll-mt-24 py-20 sm:py-32 bg-gradient-to-b from-slate-50 to-white"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-blue-500/10 backdrop-blur-xl border border-blue-500/20 rounded-full px-6 py-3 mb-4 shadow-lg">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span className="text-sm text-blue-600 font-medium">
                    Get In Touch
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  Ready to Start Your Project?
                </h2>

                <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                  Let&apos;s discuss how we can bring your vision to life with
                  quality and excellence
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-10 items-stretch">
                {/* Left Card: Contact Information (5 columns) */}
                <div className="lg:col-span-5 relative bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-3xl p-8 sm:p-10 shadow-2xl overflow-hidden border border-blue-400/20 flex flex-col justify-between">
                  <div className="absolute inset-0 bg-white/5 backdrop-blur-sm pointer-events-none" />
                  <div className="relative z-10">
                    <h3 className="text-3xl font-bold mb-8">
                      Contact Information
                    </h3>

                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Phone className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="mb-2 text-white/80">
                            Call &amp; WhatsApp
                          </p>
                          <a
                            href={CONTACT_INFO.primaryPhoneTel}
                            className="block text-lg font-medium hover:text-blue-200 transition-colors tabular-nums"
                          >
                            07013884157
                          </a>
                          <a
                            href={CONTACT_INFO.secondaryPhoneTel}
                            className="block text-lg font-medium hover:text-blue-200 transition-colors tabular-nums"
                          >
                            09039249866
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="mb-2 text-white/80">Email Address</p>
                          <a
                            href={`mailto:${CONTACT_INFO.email}`}
                            className="text-lg font-medium hover:text-blue-200 transition-colors break-all"
                          >
                            {CONTACT_INFO.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="mb-2 text-white/80">Office Location</p>
                          <p className="text-lg font-medium">
                            {CONTACT_INFO.address}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 mt-10 pt-10 border-t border-white/20">
                    <p className="text-white/80 mb-4">
                      Available 24/7 for emergencies
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        href={CONTACT_INFO.primaryPhoneTel}
                        className="flex-1 bg-white/20 backdrop-blur-xl border border-white/40 rounded-xl py-3 px-4 text-center font-medium hover:bg-white/30 transition-all shadow-xl whitespace-nowrap"
                      >
                        Call Now
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        href={CONTACT_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-green-500 backdrop-blur-xl rounded-xl py-3 px-4 text-center font-medium hover:bg-green-600 transition-all shadow-xl whitespace-nowrap"
                      >
                        WhatsApp
                      </motion.a>
                    </div>

                    {recentInquiries.length > 0 && (
                      <div className="mt-5 pt-4 border-t border-white/20 text-xs text-blue-100 flex items-center justify-between">
                        <span>
                          Latest Logged:{' '}
                          <strong className="text-white">
                            {recentInquiries[0].service}
                          </strong>
                        </span>
                        <span className="font-mono text-yellow-300 font-semibold">
                          {recentInquiries[0].id}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Card: Embedded Inline Quote Form & Interactive Cost Estimator (7 columns) */}
                <div className="lg:col-span-7 flex">
                  <InlineEstimatorAndQuoteCard
                    selectedService={selectedService}
                    onInquirySubmitted={(inquiry) =>
                      setRecentInquiries((prev) => [inquiry, ...prev])
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl p-4 inline-block mb-6">
                <Image
                  src="/images/ongmatech-logo.jpeg"
                  alt="ONGMATECH GLOBAL LTD"
                  width={82}
                  height={68}
                  referrerPolicy="no-referrer"
                  style={{ width: 'auto' }}
                  className="h-[68px] w-auto object-contain"
                />
              </div>
              <p className="text-lg font-medium mb-4 text-white/90">
                {CONTACT_INFO.tagline}
              </p>
              <p className="text-white/60 max-w-md">
                Professional construction, engineering, and smart technology
                solutions designed to meet modern standards with unmatched
                craftsmanship.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-white/70">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('gallery')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Gallery
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('why-us')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Why Choose Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('testimonials')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Client Reviews
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('faq')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    FAQ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('contact')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Contact &amp; Estimator
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-white/70">
                <li className="hover:text-white transition-colors tabular-nums">
                  <a href={CONTACT_INFO.primaryPhoneTel}>07013884157</a>
                </li>
                <li className="hover:text-white transition-colors tabular-nums">
                  <a href={CONTACT_INFO.secondaryPhoneTel}>09039249866</a>
                </li>
                <li className="hover:text-white transition-colors break-all">
                  <a href={`mailto:${CONTACT_INFO.email}`}>
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li>{CONTACT_INFO.address}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm">
                © 2026 ONGMATECH GLOBAL LTD. All rights reserved.
              </p>
              <div className="flex gap-6 text-white/60 text-sm">
                <button
                  type="button"
                  onClick={() => setActivePolicyModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setActivePolicyModal('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Improvement 3: Floating WhatsApp Quick-Chat Button */}
      <a
        href={CONTACT_INFO.whatsappQuickChatUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ONGMATECH GLOBAL LTD on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-3 rounded-full shadow-2xl shadow-green-900/30 border border-white/20 transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400"
      >
        <MessageCircle className="w-5 h-5 fill-white/20" />
        <span className="hidden sm:inline text-sm whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>

      {/* Project Inquiry Modal (triggered from Service cards or Lightbox) */}
      <ProjectInquiryModal
        key={selectedService}
        isOpen={inquiryModalOpen}
        initialService={selectedService}
        onClose={() => setInquiryModalOpen(false)}
        onInquirySubmitted={(inquiry) =>
          setRecentInquiries((prev) => [inquiry, ...prev])
        }
      />

      {/* Gallery Lightbox Modal */}
      <GalleryLightboxModal
        item={
          activeLightboxIndex >= 0
            ? GALLERY_ITEMS[activeLightboxIndex]
            : null
        }
        onClose={() => setActiveLightboxId(null)}
        onPrev={() => {
          if (activeLightboxIndex < 0) return;
          const prevIdx =
            (activeLightboxIndex - 1 + GALLERY_ITEMS.length) %
            GALLERY_ITEMS.length;
          setActiveLightboxId(GALLERY_ITEMS[prevIdx].id);
        }}
        onNext={() => {
          if (activeLightboxIndex < 0) return;
          const nextIdx = (activeLightboxIndex + 1) % GALLERY_ITEMS.length;
          setActiveLightboxId(GALLERY_ITEMS[nextIdx].id);
        }}
        onRequestSimilar={(title) => {
          setActiveLightboxId(null);
          openInquiryForService(title);
        }}
      />

      {/* Privacy Policy / Terms of Service Modal */}
      <AnimatePresence>
        {activePolicyModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  id="policy-modal-title"
                  className="text-xl font-bold text-slate-900"
                >
                  {activePolicyModal === 'privacy'
                    ? 'Privacy Policy'
                    : 'Terms of Service'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActivePolicyModal(null)}
                  aria-label="Close legal information dialog"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-slate-700" />
                </button>
              </div>
              <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
                {activePolicyModal === 'privacy' ? (
                  <>
                    <p>
                      ONGMATECH GLOBAL LTD respects your privacy and uses client
                      contact information solely to prepare engineering
                      estimates, schedule site inspections, and deliver
                      contracted construction and smart technology services.
                    </p>
                    <p>
                      We do not sell or share your personal contact details with
                      third-party marketers. For inquiries regarding your project
                      records, contact us at{' '}
                      <strong className="text-slate-900">
                        {CONTACT_INFO.email}
                      </strong>
                      .
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      All construction, renovation, electrical, ELV, smart home,
                      metal fabrication, and plumbing works executed by ONGMATECH
                      GLOBAL LTD are subject to formal site assessment, approved
                      Bill of Quantities (BOQ), and signed service agreements.
                    </p>
                    <p>
                      Emergency 24/7 support is available via{' '}
                      <strong className="text-slate-900">07013884157</strong> and{' '}
                      <strong className="text-slate-900">09039249866</strong>.
                    </p>
                  </>
                )}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActivePolicyModal(null)}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
