"use client";

/**
 * ProductCard
 * Individual product card with image, badges, price, nutrition tags,
 * and Add to Cart / Shop Now actions.
 */

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useCartStore } from "@/lib/stores/cartStore";
import type { Product } from "@/lib/data/products";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const addItem        = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      id:    product.id,
      name:  product.name,
      price: product.price,
      image: product.image,
      unit:  product.unit,
    });
    // Brief "added" feedback state
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      className="overflow-hidden rounded-3xl flex flex-col max-w-90"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={index}
      aria-label={`${product.name} product card`}
    >
      {/* Image area */}
      <div className="relative bg-[#f9f6f0] rounded-t-3xl py-6 flex items-center justify-center min-h-[300px] max-w-85 group">

        {/* Badges Container */}
        <div className="absolute top-3 right-3 flex justify-between w-full pl-6">
          {product.badges.map((badge) => (
            <span
              key={badge}
              className={`font-semibold px-2.5 py-1 rounded-full whitespace-nowrap tracking-wider ${badge === "Popular" ? "bg-green-800 text-green-100 text-[10px]" : "text-green-900 text-xs"}`}
            >
              {badge}
            </span>
          ))}
        </div>

        <Image
          src={product.image}
          alt={product.name}
          width={200}
          height={200}
          className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <div>
          <h3 className="font-semibold text-lime-900 text-base leading-tight">
            {product.name}
          </h3>
          <p className="text-lime-900 font-bold text-sm pt-1">
            ${product.price.toFixed(2)}/{product.unit}
          </p>
        </div>

        <p className="text-[var(--color-text-muted)] text-xs leading-relaxed line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        {/* Nutrition tag pills */}
        <div className="flex flex-wrap w-full gap-2 pt-1">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] text-green-950 border border-green-900/50 rounded-lg px-6 py-1"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-3">
          <button
            onClick={handleAddToCart}
            id={`shop-now-${product.id}`}
            className="inline-flex items-center gap-2 bg-orange-500 text-white font-semibold rounded-full text-xs px-3 py-2 justify-center cursor-pointer"
          >
            {added ? "Added!" : "Shop Now"}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleAddToCart}
            id={`add-to-cart-${product.id}`}
            className="inline-flex items-center gap-2 bg-green-900/20 rounded-full text-xs px-3 py-2 justify-center text-green-950 font-semibold cursor-pointer"
          >
            Add to Cart
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
