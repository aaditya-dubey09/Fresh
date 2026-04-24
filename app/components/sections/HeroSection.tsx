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
  const frameCount = 191;

  // fallback image for the hero bg
  const fallbackImage = new window.Image();
  fallbackImage.src = "/images/hero-bg.png";

  // 1. Preload frames IMMEDIATELY - no loading state
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = new Array(frameCount + 1);

    // Load images in order from the last frame to 0 (backward sequence)
    for (let i = frameCount; i >= 0; i--) {
      const img = new window.Image();
      img.src = `/images/frames/${i}.jpg`;
      loadedImages[i] = img;
    }

    setTimeout(() => {
      setImages(loadedImages);
    }, 1000);

    // Force draw the first frame immediately
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const context = canvas.getContext("2d");
      if (context && loadedImages[frameCount]) {
        const drawFirstFrame = () => {
          if (loadedImages[frameCount].complete) {
            // Set canvas size
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            // Draw first image as cover
            const img = loadedImages[frameCount];
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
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
          } else {
            loadedImages[frameCount].onload = drawFirstFrame;
          }
        };
        drawFirstFrame();
      }
    }
  }, []);

  // 2. Animation Logic - Backward sequence from 191 to 0
  useGSAP(() => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const renderFrame = (index: number) => {
      const img = images[index];
      if (img && img.complete) {
        // Draw image as cover
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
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
      }
    };

    const scrollTrigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const frameIndex = Math.round((1 - progress) * frameCount);
        renderFrame(frameIndex);
      },
    });

    return () => {
      scrollTrigger.kill();
    };
  }, [images]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-cover bg-center bg-no-repeat"
    >
      {/* ── Background Canvas ── */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 h-full w-full object-cover [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]"
      />

      {/* Fallback Image */}
      <div
        className="absolute inset-0 -z-1 h-full w-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${fallbackImage.src})` }}
      />

      {/* ── Content Layer ── */}
      <div className="container-fresh relative z-20 flex h-screen items-center">

        {/* Left Side Info */}
        <div className="max-w-md text-white">
          <motion.p
            className="mb-6 text-lg text-white/90"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Enjoy the freshness of the best<br />
            fruits picked straight from the<br />
            source, delivered to your door<br />
            every day.<br />
            <motion.span
              className="inline-flex items-center gap-2 text-sm cursor-pointer hover:text-amber-400 transition-colors mt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Learn More
              <CornerDownRight className="inline-block h-4 w-4" />
            </motion.span>
          </motion.p>

          <div className="flex gap-4 pt-6">
            <Link
              href="#products"
              className="flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-amber-600 hover:scale-105"
            >
              Shop now <ShoppingBag className="h-4 w-4" />
            </Link>
            <Link
              href="#freshness"
              className="flex items-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all duration-200 hover:bg-white/20 hover:scale-105"
            >
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Center/Right Placeholder for Balance */}
        <div className="flex-1" />

        {/* Scroll Indicator */}
        <div className="hidden flex-col items-center gap-4 md:flex">
          <span className="text-[10px] uppercase tracking-widest text-white/70 [writing-mode:vertical-lr]">
            Scroll to Explore
          </span>
          <div className="h-20 w-px bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}