import { FreshnessSection } from "./components/sections/FreshnessSection";
import { HeroSection } from "./components/sections/HeroSection";
import { OrdinaryFruitSection } from "./components/sections/OrdinaryFruitSection";
import { ProductsSection } from "./components/sections/ProductsSection";
import { PromiseSection } from "./components/sections/PromiseSection";
import Footer from "./components/ui/Footer";
import { Navbar } from "./components/ui/Navbar";
import { TickerSection } from "./components/ui/TickerSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <FreshnessSection />
      <OrdinaryFruitSection />
      {/* <TickerSection /> */}
      <PromiseSection />
      <Footer />
    </>
  );
}
