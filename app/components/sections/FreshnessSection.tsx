"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { TESTIMONIALS } from "@/lib/data/products";

const FADE_LEFT = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const FADE_RIGHT = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] } },
};

const REVIEW_FILTERS = ["Family", "Health", "Price", "Quality"];

export function FreshnessSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    if (activeIndex < TESTIMONIALS.length - 1) setActiveIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (activeIndex > 0) setActiveIndex((prev) => prev - 1);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="freshness" className="bg-[var(--color-fresh-cream)] overflow-hidden">
      <div className="container-fresh px-4 md:px-6">
        <SectionHeader
          tag="Fresh Fruits"
          txt1="Picked fresh"
          txt2="juicy"
          txt3="taste the real freshness"
        />

        <div className="pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch bg-white rounded-[3rem] p-6 md:p-14 shadow-sm border border-black/5">

            {/* Left Column: Testimonial Flow */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="flex flex-col gap-y-12" // FORCED SPACING: Controls major section gaps
            >
              {/* 1. Top Heading Layer */}
              <div className="flex flex-col gap-y-6">
                <p className="text-xs font-bold text-[var(--color-text-muted)] uppercase tracking-[0.2em] flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                  What they say about us
                </p>

                {/* 2. Filters Layer */}
                <div className="flex flex-wrap gap-3 bg-[#FDF9F0] p-2 rounded-2xl w-fit">
                  {REVIEW_FILTERS.map((filter) => (
                    <button
                      key={filter}
                      className={`text-[11px] font-black uppercase tracking-wider px-6 py-2.5 rounded-xl transition-all ${current.filter === filter
                        ? "bg-white text-[var(--color-fresh-green)] shadow-sm"
                        : "text-gray-400 hover:text-gray-600"
                        }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Quote & Person Info Layer */}
              <div className="flex flex-col gap-y-10"> {/* Gap between quote and person info */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-y-8"
                  >
                    <blockquote className="text-2xl md:text-4xl text-[#1b3617] font-bold leading-[1.2] tracking-tight">
                      &quot;{current.quote}&quot;
                    </blockquote>

                    {/* Feedback Person Info Wrapper */}
                    <div className="flex items-center gap-6 pt-6 border-t border-gray-50">
                      <div className="flex-1 space-y-1">
                        <p className="text-xl font-bold text-[#1b3617]">{current.author}</p>
                        <p className="text-sm text-[var(--color-fresh-green)] font-semibold tracking-wide">
                          {current.role}
                        </p>
                        <p className="text-xs text-gray-400 mt-3 leading-relaxed italic max-w-xs">
                          {current.context}
                        </p>
                      </div>
                      <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden ring-4 ring-[#fdf9f0]">
                        <Image
                          src={current.image}
                          alt={current.author}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 4. Navigation Layer */}
              <div className="flex items-center gap-5 mt-auto pt-4">
                <button
                  onClick={prevSlide}
                  disabled={activeIndex === 0}
                  className="w-14 h-14 rounded-full border-2 border-gray-100 flex items-center justify-center transition-all disabled:opacity-20 disabled:grayscale hover:border-[var(--color-fresh-green)] hover:text-[var(--color-fresh-green)] bg-white shadow-sm cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextSlide}
                  disabled={activeIndex === TESTIMONIALS.length - 1}
                  className="w-14 h-14 rounded-full bg-[#1b3617] text-white flex items-center justify-center transition-all disabled:opacity-20 disabled:grayscale hover:bg-[var(--color-fresh-green)] shadow-lg cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="ml-4 flex flex-col">
                  <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Step</span>
                  <span className="text-sm font-bold text-[#1b3617]">0{activeIndex + 1} / 0{TESTIMONIALS.length}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Hero Image & Loyalty Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="relative min-h-[300px] sm:min-h-[400px] md:min-h-[500px]"
            >
              <div className="rounded-[2.5rem] overflow-hidden h-full relative border-4 border-[#fdf9f0]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={current.image}
                      alt="Freshness Display"
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>

              {/* Fixed Loyalty Card Spacing */}
              <motion.div
                className="absolute bottom-8 left-8 right-8 md:right-auto md:max-w-[280px] z-20"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="backdrop-blur-xl bg-white/10 p-2 rounded-[2.2rem] border border-white/30 shadow-2xl">
                  <div className="bg-white p-6 rounded-[1.8rem]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-fresh-green)] flex items-center justify-center text-white font-black text-sm">F</div>
                      <span className="text-[10px] font-black text-gray-400">2026</span>
                    </div>
                    <h4 className="text-xl font-bold text-[#1b3617] mb-2 leading-tight">Loyal Customer <br /> Program</h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">Exclusive points on every single purchase.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}