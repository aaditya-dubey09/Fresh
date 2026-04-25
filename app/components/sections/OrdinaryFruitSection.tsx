"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { TICKER_ITEMS } from "@/lib/data/products";
import { SectionHeader } from "../ui/SectionHeader";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function OrdinaryFruitSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const innerImageRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "center center",
        scrub: 1.5,
      },
    });

    tl.fromTo(
      imageWrapperRef.current,
      {
        width: "250vw", // Start massive
        borderRadius: "0px",
      },
      {
        width: "100%", // Settle to container width
        borderRadius: "32px",
        ease: "none",
      }
    ).fromTo(
      innerImageRef.current,
      {
        scale: 1.5, // Zoomed in
      },
      {
        scale: 1, // Zoom out
        ease: "none",
      },
      0 // Start both animations at the exact same time
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="ordinary-fruit"
      className="py-24 w-full overflow-x-clip"
    >
      <div className="container-fresh px-4 md:px-6">
        <div className="pb-12">
          <SectionHeader
            tag="Ordinary Fruit"
            txt1="Not your"
            txt2="ordinary fruit"
            txt3="this is something special"
          />
        </div>
      </div>

      {/* The Wrapper Container */}
      <div
        className="flex justify-center items-center overflow-visible h-auto px-4">
        <div
          ref={imageWrapperRef}
          className="relative overflow-hidden shadow-2xl z-10"
          style={{ aspectRatio: "16/8", willChange: "width, border-radius" }}
        >
          <div ref={innerImageRef} className="relative w-full h-full will-change-transform">
            <Image
              src="/images/person-holding-fruits.png?v=20260421"
              alt="Person holding fresh organic fruits"
              fill
              className="object-cover object-center"
              sizes="250vw"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Bottom Content */}
      <div className="container-fresh px-4 md:px-6 mt-12 md:mt-20">
        <div className="flex flex-col gap-4 md:gap-0 md:flex-row items-start md:items-center justify-between md:gap-8 lg:gap-14">
          <h2 className="text-[#1b3617] font-bold text-lg shrink-0 uppercase tracking-widest">
            Gummies Health
          </h2>

          <div className="flex flex-wrap items-center gap-2 md:gap-3 flex-1">
            {TICKER_ITEMS.slice(0, 5).map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-2 text-[11px] md:text-[13px] text-gray-500 bg-stone-50 px-3 md:px-5 py-2 md:py-2.5 rounded-full font-medium"
              >
                <span>{item.emoji}</span>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <button className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-black/10 hover:bg-[#1b3617] hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0">
            <ArrowUpRight className="w-5 md:w-6 h-5 md:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}