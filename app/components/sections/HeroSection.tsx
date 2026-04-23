"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ShoppingBag, ChevronRight, CornerDownRight } from "lucide-react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const frameCount = 174;

  // 1. Preload frames
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 191; i >= 0; i--) {
      const img = new window.Image();
      img.src = `/images/frames/${i}.jpg`;
      loadedImages.push(img);
    }
    // Scheduling state update to avoid a synchronous setState inside effect body.
    const rafId = window.requestAnimationFrame(() => {
      setImages(loadedImages);
    });
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // 2. Animation Logic
  useGSAP(() => {
    if (images.length < frameCount || !canvasRef.current || !sectionRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Function to draw image like "background-size: cover"
    const render = (index: number) => {
      const img = images[index];
      if (!img || !img.complete) return;

      const canvasWidth = window.innerWidth;
      const canvasHeight = window.innerHeight;

      // Update canvas internal dimensions to match window
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      const imgRatio = img.width / img.height;
      const canvasRatio = canvasWidth / canvasHeight;

      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgRatio > canvasRatio) {
        drawHeight = canvasHeight;
        drawWidth = canvasHeight * imgRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
        offsetY = 0;
      } else {
        drawWidth = canvasWidth;
        drawHeight = canvasWidth / imgRatio;
        offsetX = 0;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      context.clearRect(0, 0, canvasWidth, canvasHeight);
      context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const sequence = { frame: 0 };

    gsap.to(sequence, {
      frame: frameCount - 1,
      snap: "frame",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=600%",
        scrub: 0.5,
        pin: true,
      },
      onUpdate: () => render(sequence.frame),
    });

    // Initial render and handle resize
    render(0);
    window.addEventListener("resize", () => render(Math.floor(sequence.frame)));
    return () => window.removeEventListener("resize", () => render(Math.floor(sequence.frame)));
  }, [images]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden hero-bg"
    >
      {/* ── Background Canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* ── Dark Overlay (Optional - makes text more readable) ── */}
      <div className="absolute inset-0 z-10 bg-black/20" />

      {/* ── Content Layer ── */}
      <div className="container-fresh relative z-20 flex h-screen items-center">

        {/* Left Side Info */}
        <div className="max-w-md text-white">
          <motion.p
            className="mb-6 text-lg text-white/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Enjoy the freshness of the best<br />
            fruits picked straight from the<br />
            source, delievered to your door<br />
            every day.<br />
            <motion.span className="text-sm items-center gap-2">Learn More
              <CornerDownRight className="inline-block h-4 w-4 text-white" />
            </motion.span>
          </motion.p>

          <div className="flex gap-4 pt-6">
            <Link
              href="#products"
              className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-white/80 text-shadow-2xl text-shadow-black transition-colors duration-200 hover:bg-amber-600/90"
            >
              Shop now <ShoppingBag className="h-4 w-4" />
            </Link>
            <Link
              href="#freshness"
              className="flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/20"
            >
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Center/Right Placeholder for Balance */}
        <div className="flex-1" />

        {/* Scroll Indicator */}
        <div className="hidden flex-col items-center gap-4 md:flex">
          <span className="text-[10px] uppercase tracking-widest text-white/50 [writing-mode:vertical-lr]">
            Scroll to Explore
          </span>
          <div className="h-20 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}