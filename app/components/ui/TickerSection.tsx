"use client";

/**
 * TickerSection
 * Infinite scrolling marquee / ticker strip showing fruit category tags.
 * Duplicated for seamless loop.
 */

import { TICKER_ITEMS } from "@/lib/data/products";
import { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";

export function TickerSection() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      x: ["0%", "-50%"],
      transition: {
        duration: 20,
        ease: "linear",
        repeat: Infinity,
      },
    });
  }, [controls]);

  return (
    <div className="py-4 bg-gradient-to-t from-white via-white to-transparent overflow-hidden">
      <div className="flex w-max">
        <motion.div
          animate={controls}
          className="flex items-center gap-8 pr-8"
        >
          {doubled.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm font-medium whitespace-nowrap flex-shrink-0"
            >
              <span className="text-base">{item.emoji}</span>
              <span>{item.label}</span>
              <span className="w-1 h-1 rounded-full bg-gray-300 ml-2" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
