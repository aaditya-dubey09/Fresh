"use client";

/**
 * Navbar component
 * Fixed navigation with transparent-to-solid scroll transition,
 * cart count badge, currency selector, and mobile hamburger menu.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { Heart, User, Menu, X, ChevronDown, ArrowUpRight, GlobeIcon, ShoppingBag } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/lib/stores/cartStore";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Fresh fruit", href: "#products" },
  { label: "Businesses", href: "#promise" },
  { label: "About us", href: "#about" },
  { label: "Contact Us", href: "#contact" },
];

const LANGUAGES = ["eng", "हिन्दी", "français", "español", "italiano", "Deutsch"];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState("eng");
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const cartItemCount = useCartStore((state) => state.getTotalItems());

  // 4520px is the scroll position where the hero canvas animation ends and the hero section almost completes, so we start the navbar transition around there.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 4520);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-amber-500/50 backdrop-blur-2xl"
          : "bg-transparent"
          }`}
      >
        <nav className="container-fresh flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className={`font-sans text-2xl font-bold tracking-tight transition-colors text-amber-200`}
            >
              FRESH.
            </Link>
            {/* Language selector — desktop */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                className={`flex items-center gap-1 text-sm font-medium transition-colors text-white/90 cursor-pointer`}
                aria-label="Select language"
              >
                <GlobeIcon size={18} />
                {language}
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {showLanguageDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full right-0 backdrop-blur-2xl rounded-lg shadow-lg py-1 min-w-[80px] z-50"
                  >
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => {
                          setLanguage(lang);
                          setShowLanguageDropdown(false);
                        }}
                        className={`w-full text-left px-4 py-2 text-sm cursor-pointer ${language === lang
                          ? "text-amber-400 hover:text-amber-200 font-semibold hover:bg-black/10 overflow-hidden"
                          : "text-white/60 hover:text-white hover:bg-black/10 overflow-hidden"
                          }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center Nav Links — desktop only */}
          <ul className={`hidden md:flex items-center gap-6 ${isScrolled ? "bg-transparent" : "bg-white shadow-lg"} rounded-full pr-1 pl-4 py-1`}>
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`${isScrolled ? 'text-md text-white' : 'text-sm'} font-medium transition-colors duration-300 ${link.label === "Contact Us" ? "text-white hover:bg-orange-400" : "text-black/90 hover:text-[var(--color-fresh-orange)]"
                    } ${link.label === "Contact Us" ? "hidden md:inline-flex items-center gap-2 bg-[var(--color-fresh-orange)] p-2 text-sm rounded-full" : ""}`}
                >
                  {link.label === 'Contact Us' ? (
                    <>
                      {link.label} <ArrowUpRight className="w-4 h-4" />
                    </>
                  ) : (
                    link.label
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side actions */}
          <div className="flex items-center gap-3 bg-white rounded-full pr-2 pl-1 py-1 shadow-lg">

            {/* Cart */}
            <button
              className={`relative pr-2 py-0.5 text-sm rounded-full transition-colors inline-flex gap-1 items-center bg-amber-400 text-gray-900 cursor-pointer ${isScrolled
                ? "hover:bg-amber-400/60"
                : "hover:bg-amber-400"
                }`}
              aria-label={`Cart with ${cartItemCount} items`}
            >
              <span className="relative bg-gray-800 p-2 rounded-full">
                {cartItemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-[var(--color-fresh-orange)] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
                <ShoppingBag className="w-4 h-4" color="white" />
              </span>
              Cart {cartItemCount > 0 ? ` (${cartItemCount})` : ""}
            </button>

            {/* Wishlist */}
            <button
              className={`p-1.5 rounded-full transition-colors hidden md:block cursor-pointer ${isScrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
                }`}
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" color="black" />
            </button>

            {/* User */}
            <button
              className={`p-1.5 rounded-full transition-colors hidden md:block cursor-pointer ${isScrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
                }`}
              aria-label="User account"
            >
              <User className="w-5 h-5" color="black" />
            </button>

            {/* Hamburger — mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-1.5 rounded-full transition-colors cursor-pointer ${isScrolled
                ? "text-gray-700 hover:bg-gray-100"
                : "text-white hover:bg-white/10"
                }`}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-40 w-72 bg-white shadow-2xl flex flex-col pt-20 px-6 pb-8 md:hidden"
          >
            <ul className="flex flex-col gap-6 mb-8">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-lg font-semibold text-gray-800 hover:text-[var(--color-fresh-green)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary bg-amber-500 hover:[var(--fresh-orange-dark)] justify-center"
            >
              Contact Us
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay backdrop */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
