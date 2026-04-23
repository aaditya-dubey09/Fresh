"use client";

/**
 * OrdinaryFruitSection
 * Fixed: Vertical spacing around the hero image using padding and gap logic.
 */

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { TICKER_ITEMS } from "@/lib/data/products";
import { SectionHeader } from "../ui/SectionHeader";

export function OrdinaryFruitSection() {
  return (
    <section
      id="ordinary-fruit"
      className="bg-[var(--color-fresh-cream)] py-14 overflow-hidden w-full"
    >
      <div className="container-fresh px-4 md:px-6">

        {/* Main Wrapper: Using gap to ensure Header, Image, and Ticker stay separated */}
        <div className="flex flex-col">

          {/* ── Section Header Group ── */}
          {/* Added a container with padding-bottom to push the image away */}
          <div className="pb-2 md:pb-4">
            <SectionHeader
              tag="Ordinary Fruit"
              txt1="Not your"
              txt2="ordinary fruit"
              txt3="this is something special"
            />
          </div>

          {/* ── Full-width image ── */}
          {/* Wrapped in a div with vertical padding to force "internal" margin that won't collapse */}
          <div className="py-1 md:py-2">
            <motion.div
              className="relative w-full rounded-[2rem] overflow-hidden"
              style={{ aspectRatio: "16/7" }}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/person-holding-fruits.png?v=20260421"
                alt="Person holding fresh organic fruits"
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority
              />
              {/* Subtle dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </motion.div>
          </div>

          {/* ── Bottom ticker row ── */}
          {/* Added pt-8 to ensure space between the image container and the ticker */}
          <div className="pt-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-14">
            <h2 className="text-[#1b3617] font-bold text-lg shrink-0">
              Gummies Health
            </h2>

            <div className="flex flex-wrap items-center gap-3 flex-1">
              {TICKER_ITEMS.slice(0, 5).map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-2 text-[13px] text-[var(--color-text-muted)] bg-white/60 backdrop-blur-sm border border-black/5 px-4 py-2 rounded-full font-medium"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                >
                  <span className="text-base">{item.emoji}</span>
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              id="ordinary-see-more"
              className="w-10 h-10 rounded-full border-1 hover:border-transparent hover:bg-[#1b3617] text-black hover:text-white flex items-center justify-center transition shrink-0 cursor-pointer"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.3 }}
              aria-label="See more categories"
            >
              <ArrowUpRight className="w-5 h-5" />
            </motion.button>
          </div>

        </div>
      </div>
    </section>
  );
}