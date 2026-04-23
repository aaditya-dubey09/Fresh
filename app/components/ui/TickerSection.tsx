"use client";

/**
 * TickerSection
 * Infinite scrolling marquee / ticker strip showing fruit category tags.
 * Pauses on hover. Duplicated for seamless loop.
 */

import { TICKER_ITEMS } from "@/lib/data/products";

export function TickerSection() {
  // Duplicate items for seamless infinite loop
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div
      className="py-4 border-y border-gray-200 bg-white overflow-hidden"
      aria-label="Fruit category ticker"
    >
      <div className="ticker-wrapper">
        <div className="animate-ticker flex items-center gap-8 pr-8">
          {doubled.map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-dark)] whitespace-nowrap flex-shrink-0"
            >
              <span className="text-base">{item.emoji}</span>
              <span>{item.label}</span>
              {/* Dot separator */}
              <span className="w-1 h-1 rounded-full bg-gray-300 ml-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
