"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data/products";
import { ProductCard } from "@/app/components/ui/ProductCard";

const DISPLAYED_PRODUCTS = PRODUCTS.slice(0, 3);

export function ProductsSection() {
  return (
    <section id="products" className="relative overflow-x-hidden">
      {/* ── Section header ── */}
      <div className="container-fresh px-4 md:px-6 pt-12 md:pt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Reverting to your original layout: 
              - Used flex-wrap for mobile so it doesn't clip.
              - Kept the "sandwich" look with the Strawberry between text.
          */}
          <div className="flex flex-wrap items-center justify-start gap-y-6 md:gap-y-8 md:gap-2">
            <h2 className="text-4xl md:text-5xl font-bold text-lime-950/90 leading-tight">
              Modern Body{" "}
            </h2>

            <div className="inline-flex flex-col items-center justify-end w-fit px-4">
              <Image
                src="/images/strawberry.png?v=20260421"
                alt="Fresh strawberry"
                width={100}
                height={100}
                className="object-contain translate-y-1 drop-shadow-lg w-16 h-auto md:w-[100px]"
              />
              <p className="text-lime-900 max-w-60 text-center text-xs md:text-sm mt-2">
                <span className="font-semibold">Sweet strawberries</span>
                <br />
                Handpicked from the finest orchards
              </p>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-text-dark)] leading-tight">
              <span className="text-lime-950/90">
                Immune Formulation
              </span>
            </h2>
          </div>
        </motion.div>
      </div>

      {/* ── Watermark and Grid Container ── */}
      <div className="relative mt-12 md:mt-0 overflow-hidden">
        {/* The FRESH Watermark */}
        <motion.div
          className="relative z-0 flex justify-end pr-10 md:pr-40 select-none pointer-events-none"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span
            className={`font-mono font-black text-lime-950 leading-none tracking-tighter`}
            style={{
              fontSize: "clamp(6rem, 16vw, 14rem)",
            }}
            aria-hidden="true"
          >
            FRESH
          </span>
        </motion.div>

        {/* The Product Grid */}
        <div className="relative z-10 flex justify-center px-4 pb-12 md:-translate-y-22">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-0 w-full max-w-6xl bg-white p-4 md:p-4 rounded-3xl shadow-[0_0_30px_20px_rgba(0,0,0,0.1)]">
            {DISPLAYED_PRODUCTS.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}