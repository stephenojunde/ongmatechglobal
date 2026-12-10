'use client';

import React, { useState } from 'react';
import {
  Calculator,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Phone,
  Clock,
  Layers,
  ChevronRight,
} from 'lucide-react';
import {
  SERVICES,
  CONTACT_INFO,
  EstimatorServiceKey,
  EstimatorPropertyScale,
  EstimatorTier,
  calculateProjectEstimate,
  ProjectInquiryInput,
  validateProjectInquiry,
  buildWhatsAppInquiryUrl,
} from '@/lib/site-data';

const PROPERTY_SCALES: EstimatorPropertyScale[] = [
  '2-3 Bedroom Flat',
  '4-5 Bedroom Duplex',
  'Commercial Office / Retail',
  'Estate / Multi-Unit',
];

const TIERS: EstimatorTier[] = ['Standard', 'Premium', 'Turnkey Executive'];

interface InlineEstimatorAndQuoteCardProps {
  selectedService?: string;
  onInquirySubmitted?: (inquiry: ProjectInquiryInput & { id: string }) => void;
}

export default function InlineEstimatorAndQuoteCard({
  selectedService = 'Building Construction',
  onInquirySubmitted,
}: InlineEstimatorAndQuoteCardProps) {
  const [activeTab, setActiveTab] = useState<'quote' | 'estimator'>('quote');

  // Estimator state
  const [estService, setEstService] = useState<EstimatorServiceKey>(
    (SERVICES.find((s) => s.title === selectedService)?.title as EstimatorServiceKey) ||
      'Building Construction'
  );
  const [propertyScale, setPropertyScale] =
    useState<EstimatorPropertyScale>('4-5 Bedroom Duplex');
  const [tier, setTier] = useState<EstimatorTier>('Premium');

  const estimateResult = calculateProjectEstimate({
    service: estService,
    propertyScale,
    tier,
  });

  // Inline Quote Form state
  const [form, setForm] = useState<ProjectInquiryInput>({
    fullName: '',
    phone: '',
    email: '',
    service: selectedService || 'Building Construction',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProjectInquiryInput, string>>
  >({});
  const [submittedRecord, setSubmittedRecord] = useState<
    (ProjectInquiryInput & { id: string }) | null
  >(null);

  const handleUseEstimateInForm = () => {
    setForm((prev) => ({
      ...prev,
      service: estService,
      message: `${estimateResult.summaryText} Scope: ${estimateResult.recommendedSpec}.`,
    }));
    setSubmittedRecord(null);
    setActiveTab('quote');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateProjectInquiry(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const record = {
      ...form,
      id: `ONG-${Math.floor(100000 + Math.random() * 900000)}`,
    };
    setErrors({});
    setSubmittedRecord(record);
    if (onInquirySubmitted) {
      onInquirySubmitted(record);
    }
  };

  const estimatorWhatsAppUrl = `https://wa.me/${
    CONTACT_INFO.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello ${CONTACT_INFO.companyName}, I used your project estimator:\n${estimateResult.summaryText}\nRecommended Scope: ${estimateResult.recommendedSpec}\nPlease share a detailed BOQ or schedule an inspection.`
  )}`;

  return (
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-200/80 flex flex-col justify-between">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Project Quote &amp; Estimator
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Request an engineering quote directly or calculate an instant ballpark estimate
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div
            className="inline-flex items-center p-1 bg-slate-100 rounded-xl self-start sm:self-auto"
            role="tablist"
            aria-label="Contact form or cost estimator mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quote'}
              onClick={() => setActiveTab('quote')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'quote'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Send className="w-3.5 h-3.5" />
              <span>Request Quote</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'estimator'}
              onClick={() => setActiveTab('estimator')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'estimator'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Cost Estimator</span>
            </button>
          </div>
        </div>

        {activeTab === 'estimator' ? (
          <div className="space-y-5">
            <div>
              <label
                htmlFor="estimator-service"
                className="block text-xs font-semibold text-slate-700 mb-1.5"
              >
                1. Select Service Category
              </label>
              <select
                id="estimator-service"
                value={estService}
                onChange={(e) =>
                  setEstService(e.target.value as EstimatorServiceKey)
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              >
                {SERVICES.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                2. Property Scale / Project Size
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PROPERTY_SCALES.map((scale) => (
                  <button
                    type="button"
                    key={scale}
                    onClick={() => setPropertyScale(scale)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                      propertyScale === scale
                        ? 'bg-blue-50 border-blue-600 text-blue-800 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {scale}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                3. Specification Tier
              </span>
              <div className="grid grid-cols-3 gap-2">
                {TIERS.map((t) => (
                  <button
                    type="button"
                    key={t}
                    onClick={() => setTier(t)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border text-center transition-all cursor-pointer whitespace-nowrap ${
                      tier === t
                        ? 'bg-blue-600 border-blue-600 text-white font-semibold shadow-sm'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Computed Estimate Output Box */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/90 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <span className="text-xs font-semibold text-slate-500">
                  Estimated Budget Range
                </span>
                <span
                  data-testid="estimator-budget-range"
                  className="text-2xl font-extrabold text-blue-700 tabular-nums"
                >
                  {estimateResult.formattedRange}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/80 grid sm:grid-cols-2 gap-3 text-xs">
                <div className="flex items-start gap-2 text-slate-700">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block">Est. Completion:</span>
                    <strong className="text-slate-900 tabular-nums">
                      {estimateResult.estimatedDuration}
                    </strong>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-slate-700">
                  <Layers className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-slate-500 block">Typical Deliverables:</span>
                    <strong className="text-slate-900">
                      {estimateResult.recommendedSpec}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <button
                type="button"
                onClick={handleUseEstimateInForm}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold py-3 px-5 rounded-xl shadow-lg shadow-blue-600/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Book Inspection with Estimate</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={estimatorWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 px-5 rounded-xl transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send to WhatsApp</span>
              </a>
            </div>
          </div>
        ) : submittedRecord ? (
          <div className="text-center py-6 space-y-5">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-600">
                Reference {submittedRecord.id}
              </p>
              <h4 className="text-2xl font-bold text-slate-900 mt-1">
                Quote Request Logged
              </h4>
              <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                Thank you,{' '}
                <strong className="text-slate-900">
                  {submittedRecord.fullName}
                </strong>
                . Our engineering desk has received your brief for{' '}
                <strong className="text-blue-700">
                  {submittedRecord.service}
                </strong>
                .
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-4 text-left text-xs space-y-1.5 border border-slate-200">
              <div className="flex justify-between">
                <span className="text-slate-500">Service:</span>
                <span className="font-semibold text-slate-900">
                  {submittedRecord.service}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Phone / WhatsApp:</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {submittedRecord.phone}
                </span>
              </div>
              <div className="pt-1.5 border-t border-slate-200/80">
                <span className="text-slate-500 block mb-0.5">Project Brief:</span>
                <p className="text-slate-800">{submittedRecord.message}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppInquiryUrl(submittedRecord)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 px-4 rounded-xl transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Fast-Track on WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.primaryPhoneTel}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 px-4 rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call 07013884157</span>
              </a>
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmittedRecord(null);
                setForm({
                  fullName: '',
                  phone: '',
                  email: '',
                  service: selectedService || 'Building Construction',
                  message: '',
                });
              }}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Submit Another Project Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inline-fullName"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="inline-fullName"
                  type="text"
                  value={form.fullName}
                  onChange={(e) =>
                    setForm({ ...form, fullName: e.target.value })
                  }
                  placeholder="e.g. Engr. Tunde Adeyemi"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inline-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="inline-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 0803 123 4567"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inline-service"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Service Required *
                </label>
                <select
                  id="inline-service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.service}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inline-email"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="inline-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="inline-message"
                className="block text-xs font-semibold text-slate-700 mb-1"
              >
                Project Location &amp; Brief *
              </label>
              <textarea
                id="inline-message"
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Describe your building, renovation, solar/electrical, or smart home requirements and site location..."
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Project Request</span>
            </button>
          </form>
        )}
      </div>

      {/* Quick Service Selector Footer inside Card */}
      <div className="mt-6 pt-5 border-t border-slate-200/80">
        <p className="text-xs font-medium text-slate-500 mb-2.5">
          Quick-select a service category:
        </p>
        <div className="flex flex-wrap gap-1.5">
          {SERVICES.map((s) => (
            <button
              type="button"
              key={s.id}
              onClick={() => {
                setEstService(s.title as EstimatorServiceKey);
                setForm((prev) => ({ ...prev, service: s.title }));
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                (activeTab === 'estimator' ? estService : form.service) ===
                s.title
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s.shortTitle}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
