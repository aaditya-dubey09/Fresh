'use client'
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

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <FreshnessSection />
      <OrdinaryFruitSection />
      <PromiseSection />
      <div className="min-h-screen relative flex items-center justify-center overflow-hidden pb-15">
        <div className='bg-gradient-to-b from-amber-600/50 h-full w-full absolute top-0 left-0 rounded-b-full' />
        <motion.div
          className="absolute select-none pointer-events-none"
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
