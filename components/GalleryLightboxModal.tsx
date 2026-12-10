'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, MapPin, Wrench } from 'lucide-react';
import { GalleryItem } from '@/lib/site-data';

interface GalleryLightboxModalProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (serviceTitle: string) => void;
}

export default function GalleryLightboxModal({
  item,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
}: GalleryLightboxModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-4xl bg-slate-900 text-white rounded-3xl overflow-hidden shadow-2xl border border-white/15"
          >
            <div className="relative h-72 sm:h-96 md:h-[440px] bg-slate-950">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/30" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>

              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next project photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-blue-400 font-medium mb-1">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{item.timeline}</span>
                </div>
                <h3 id="lightbox-title" className="text-2xl font-bold text-white">
                  {item.title} — {item.deliverableMetric}
                </h3>
                <p className="text-sm text-slate-300 mt-1">{item.scope}</p>
              </div>

              <button
                type="button"
                onClick={() => onRequestSimilar(item.title)}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-6 py-3 rounded-full shadow-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Wrench className="w-4 h-4" />
                Request Similar Project
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
