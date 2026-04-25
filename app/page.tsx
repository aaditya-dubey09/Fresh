'use client'
import { gsap, ScrollTrigger } from "@/lib/gsap_setup";
import Circle from "./components/sections/Circle";
import { FreshnessSection } from "./components/sections/FreshnessSection";
import { HeroSection } from "./components/sections/HeroSection";
import { OrdinaryFruitSection } from "./components/sections/OrdinaryFruitSection";
import { ProductsSection } from "./components/sections/ProductsSection";
import { PromiseSection } from "./components/sections/PromiseSection";
import Footer from "./components/ui/Footer";
import { Navbar } from "./components/ui/Navbar";
import { TickerSection } from "./components/ui/TickerSection";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");

  const SECTIONS = useMemo(() => [
    { id: "hero", label: "Home" },
    { id: "products", label: "Products" },
    { id: "freshness", label: "Freshness" },
    { id: "ordinary-fruit", label: "Ordinary Fruits" },
    { id: "promise", label: "Promise" },
    { id: "circle", label: "Top Products" },
  ], [])

  useEffect(() => {
    // Using a slight delay to ensure Hero canvas/images are ready
    const timer = setTimeout(() => {
      const triggers = SECTIONS.map((section) => {
        return ScrollTrigger.create({
          trigger: `#${section.id}`,
          start: "top 40%",
          end: "bottom 40%",
          onEnter: () => setActiveSection(section.id),
          onEnterBack: () => setActiveSection(section.id),
        });
      });

      // Refresh to account for the Hero's pinned height
      ScrollTrigger.refresh();

      return () => {
        triggers.forEach(t => t.kill());
      };
    }, 1000); // Reduced delay to 1s to match image settimeout in HeroSection

    return () => clearTimeout(timer);
  }, [SECTIONS]);

  const scrollTo = (id: string) => {
    if (typeof window === "undefined") return;
    gsap.to(window, {
      duration: 1,
      scrollTo: { y: `#${id}`, autoKill: false },
    });
  };
  return (
    <>
      <Navbar />
      {/* Scroll Indicator */}
      <div className="!fixed right-2 top-1/2 !z-50 hidden -translate-y-1/2 flex-col items-center gap-2 md:flex bg-white rounded-full p-3 shadow-lg"
      >
        <div className="flex flex-col gap-1">
          {SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className="group relative flex items-center justify-center p-1 outline-none cursor-pointer"
              >
                <motion.div
                  layout
                  initial={false}
                  animate={{
                    height: isActive ? 32 : 4,
                    backgroundColor: isActive ? "#f59e0b" : "rgba(0,0,0,0.3)",
                  }}
                  className="w-1 rounded-full transition-colors group-hover:bg-amber-400"
                />
                <span className="absolute right-8 scale-0 bg-white/90 px-2 py-1 text-[10px] text-black opacity-0 transition-all tracking-wider shadow-lg group-hover:scale-100 group-hover:opacity-100 rounded-lg whitespace-nowrap">
                  {section.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <HeroSection />
      <ProductsSection />
      <FreshnessSection />
      <OrdinaryFruitSection />
      <PromiseSection />
      <div className="min-h-screen relative flex items-center justify-center overflow-x-clip overflow-y-visible pb-15">
        <div className='bg-gradient-to-b from-amber-600/50 h-full w-full absolute top-0 left-0 rounded-b-full' />
        <motion.div
          className="absolute select-none pointer-events-none text-[var(--color-fresh-cream)]"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span
            className={`watermark`}
            style={{
              fontSize: "clamp(6rem, 16vw, 14rem)",
            }}
            aria-hidden="true"
          >
            products
          </span>
        </motion.div>
        <Circle />
      </div>
      <TickerSection />
      <Footer />
    </>
  );
}
