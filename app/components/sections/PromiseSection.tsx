"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Truck, MapPin } from "lucide-react";
import { PRODUCTS, PROMISE_FEATURES } from "@/lib/data/products";
import Link from "next/link";
import { SectionHeader } from "../ui/SectionHeader";

const SHOWCASE_PRODUCTS = PRODUCTS.slice(0, 3);

const ICON_MAP: Record<string, React.ReactNode> = {
  "🚚": <Truck className="w-4 h-4" />,
  "📍": <MapPin className="w-4 h-4" />,
};

export function PromiseSection() {
  return (
    <section
      id="promise"
      className="relative py-14 overflow-hidden w-full"
    >
      <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-t from-amber-600/50 rounded-tl-full" />
      <div className="container-fresh px-4 md:px-6">
        <div className="flex flex-col gap-16">

          {/* ── Section Header Group ── */}
          <div className="flex flex-col gap-2">
            <SectionHeader
              tag="Our Promise"
              txt1="Not just"
              txt2="ordinary fruit"
              txt3="this is extraordinary"
            />

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:gap-8 pt-4 border-t border-black/5 z-1">
              <motion.div
                className="flex flex-wrap gap-3"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                {PROMISE_FEATURES.map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-text-dark)]"
                  >
                    <span className="text-[var(--color-fresh-green)]">
                      {ICON_MAP[feature.icon] ?? feature.icon}
                    </span>
                    {feature.label}
                  </div>
                ))}
              </motion.div>

              <motion.div
                className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 shrink-0 w-full md:w-auto"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                <button className="rounded-full px-3 py-2 border border-black hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer text-sm inline-flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start">
                  Track Order <ArrowUpRight className="w-4 h-4" />
                </button>
                <Link
                  href="#products"
                  className="rounded-full px-3 py-2 transition-colors duration-200 cursor-pointer border border-amber-500 hover:border-amber-600 text-white bg-amber-500 hover:bg-amber-600 text-sm inline-flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-start"
                >
                  Shop Now <ArrowUpRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </div>
          </div>

          {/* ── Product Showcase Grid ── */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SHOWCASE_PRODUCTS.map((product, i) => {
              const isImageTop = i % 2 !== 0; // The second card (index 1) will have image at top

              // Reusable Image Component to avoid duplication
              const ProductImage = (
                <div className="relative flex justify-center items-center bg-gradient-to-b from-[#f9f6f0] to-white rounded-2xl min-h-[220px] border border-black/5 shadow-inner overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={160}
                    height={160}
                    className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"
                  />
                </div>
              );

              return (
                <motion.article
                  key={product.id}
                  className="flex flex-col h-full"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Rating Header */}
                  <div className="flex items-center justify-between pb-4 border-b-2 border-black/10 rounded-t-2xl p-5 bg-gradient-to-t from-white via-white to-white/20 z-1 border-b-0 mb-[-1px]">
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        <span className="inline-flex items-center">
                          <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-xs drop-shadow-2xl inline-flex items-center justify-center">🥝</span>
                          <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-xs drop-shadow-2xl inline-flex items-center justify-center">🍍</span>
                          <span className="bg-gradient-to-tl from-pink-500/50 via-transparent to-transparent rounded-full px-1 pt-1 text-xs drop-shadow-2xl inline-flex items-center justify-center">🍎</span>
                        </span>
                      </div>
                      <span className="text-[10px] text-[var(--color-text-muted)] font-bold uppercase tracking-widest">
                        Product 0{i + 1}
                      </span>
                    </div>
                    <ArrowUpRight className="w-6 h-6" />
                  </div>

                  {/* Content Card */}
                  <div className="group relative bg-white rounded-b-2xl p-6 border-2 border-black/10 flex flex-col flex-1 gap-6 hover:shadow-2xl transition-all duration-500">

                    {/* If index is odd, show image FIRST and tags right below it */}
                    {isImageTop &&
                      ProductImage}
                    {isImageTop &&
                      <div className="flex gap-2 mt-auto">
                        <div className="flex justify-between w-full">
                          {product.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-[#2d5a27]/5 text-[#2d5a27] rounded-full px-3 py-1.5 font-bold uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    }

                    {/* Text Section */}
                    <div className="flex flex-col gap-3">
                      <h3 className="font-bold text-[var(--color-text-dark)] text-2xl leading-tight">
                        {product.name}
                      </h3>
                      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                        {product.shortDescription}
                      </p>
                    </div>

                    {!isImageTop &&
                      <div className="flex gap-2 mt-auto">
                        <div className="flex justify-between items-center w-full">
                          {product.tags.slice(0, 2).map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] bg-[#2d5a27]/5 text-[#2d5a27] rounded-full px-3 py-1.5 font-bold uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>}

                    {/* If index is even, show image LAST */}
                    {!isImageTop && ProductImage}

                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}