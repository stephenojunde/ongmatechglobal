'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  CheckCircle2,
  Phone,
  Send,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import {
  SERVICES,
  CONTACT_INFO,
  ProjectInquiryInput,
  validateProjectInquiry,
  buildWhatsAppInquiryUrl,
} from '@/lib/site-data';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
  onInquirySubmitted?: (inquiry: ProjectInquiryInput & { id: string }) => void;
}

export default function ProjectInquiryModal({
  isOpen,
  initialService = 'Building Construction',
  onClose,
  onInquirySubmitted,
}: ProjectInquiryModalProps) {
  const [form, setForm] = useState<ProjectInquiryInput>({
    fullName: '',
    phone: '',
    email: '',
    service: initialService || 'Building Construction',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ProjectInquiryInput, string>>
  >({});
  const [submittedInquiry, setSubmittedInquiry] = useState<
    (ProjectInquiryInput & { id: string }) | null
  >(null);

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
    setSubmittedInquiry(record);
    if (onInquirySubmitted) {
      onInquirySubmitted(record);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedInquiry(null);
    setErrors({});
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-6 py-5 text-white flex items-center justify-between">
              <div>
                <h3 id="inquiry-modal-title" className="text-xl font-bold">
                  Start Your Project
                </h3>
                <p className="text-sm text-blue-100 mt-0.5">
                  Request a consultation or project quote from our engineering team
                </p>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close project inquiry modal"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-6 max-h-[80vh] overflow-y-auto">
              {submittedInquiry ? (
                <div className="text-center py-4 space-y-5">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-blue-600 tracking-wide">
                      Reference {submittedInquiry.id}
                    </p>
                    <h4 className="text-2xl font-bold text-slate-900 mt-1">
                      Project Inquiry Received
                    </h4>
                    <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                      Thank you, <span className="font-semibold text-slate-900">{submittedInquiry.fullName}</span>. Our team has logged your request for{' '}
                      <span className="font-semibold text-blue-600">{submittedInquiry.service}</span> and will reach out to{' '}
                      <span className="font-semibold text-slate-900">{submittedInquiry.phone}</span>.
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-4 text-left text-sm space-y-1.5 border border-slate-200/80">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Selected Service:</span>
                      <span className="font-medium text-slate-900">{submittedInquiry.service}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Contact Number:</span>
                      <span className="font-medium text-slate-900">{submittedInquiry.phone}</span>
                    </div>
                    <div className="pt-1 border-t border-slate-200/70">
                      <span className="text-slate-500 block mb-1">Project Brief:</span>
                      <p className="text-slate-800">{submittedInquiry.message}</p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <a
                      href={buildWhatsAppInquiryUrl(submittedInquiry)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Send via WhatsApp
                    </a>
                    <a
                      href={CONTACT_INFO.primaryPhoneTel}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-xl transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      Call 07013884157
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="text-sm text-slate-500 hover:text-slate-800 font-medium"
                  >
                    Done & Return to Page
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="inquiry-fullName"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inquiry-fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) =>
                        setForm({ ...form, fullName: e.target.value })
                      }
                      placeholder="e.g. Engr. Tunde Adeyemi"
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-sm font-medium text-slate-700 mb-1"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="inquiry-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        placeholder="e.g. 0803 123 4567"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-sm font-medium text-slate-700 mb-1"
                      >
                        Email Address (Optional)
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-service"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Service Category *
                    </label>
                    <select
                      id="inquiry-service"
                      value={form.service}
                      onChange={(e) =>
                        setForm({ ...form, service: e.target.value })
                      }
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-sm font-medium text-slate-700 mb-1"
                    >
                      Project Scope & Location *
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Tell us about your project requirements, site location, and timeline..."
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleResetAndClose}
                      className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white text-sm font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                    >
                      <Send className="w-4 h-4" />
                      Submit Project Request
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
