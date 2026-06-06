// components/Navbar.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Sparkles,
  Home,
  User,
  FolderKanban,
  Mail,
} from "lucide-react";

interface NavLink {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navLinks: NavLink[] = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Contact", href: "/contact", icon: Mail },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Active link-i pathname-ə görə təyin et
  const activeIndex = navLinks.findIndex((link) => link.href === pathname);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobil menyunu route dəyişəndə bağla
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Mobil menyu açıq olanda body scroll-unu deaktiv et
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group relative flex items-center gap-2">
            <div className="relative">
              <Sparkles className="w-6 h-6 text-indigo-400 absolute -top-1 -left-10 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110" />
              <span className="text-2xl font-bold bg-gradient-to-r from-white via-indigo-300 to-purple-400 bg-clip-text text-transparent tracking-tight">
                Davud Qədirov
              </span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 group-hover:scale-150 transition-transform duration-300" />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = link.href === pathname;

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  prefetch={true}
                  className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 group flex items-center gap-2 ${
                    isActive
                      ? "text-white bg-white/10 backdrop-blur-sm"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-all duration-300 ${
                      isActive
                        ? "text-indigo-400"
                        : "group-hover:text-indigo-400"
                    }`}
                  />
                  <span>{link.name}</span>
                  {isActive && (
                    <>
                      <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-md -z-0" />
                      <span className="absolute -bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" />
                    </>
                  )}
                </Link>
              );
            })}

            {/* CTA Button */}
            <Link
              href="/contact"
              prefetch={true}
              className={`ml-4 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 ${
                pathname === "/contact"
                  ? "bg-white/10 backdrop-blur-sm text-white border border-white/10"
                  : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/25"
              }`}
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative w-10 h-10 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:scale-105"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Menunu bağla" : "Menunu aç"}
            aria-expanded={isOpen}
          >
            {isOpen ? (
              <X size={20} className="text-white" />
            ) : (
              <Menu size={20} className="text-white" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden fixed inset-x-0 top-[72px] transition-all duration-500 overflow-hidden z-40 ${
            isOpen
              ? "max-h-[calc(100vh-72px)] opacity-100"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <div className="bg-[#0a0a0f]/95 backdrop-blur-xl border-t border-white/10 shadow-2xl">
            <div className="px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isActive = link.href === pathname;

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    prefetch={true}
                    className={`flex items-center gap-4 px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-white border border-indigo-500/30"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        isActive ? "text-indigo-400" : "text-gray-500"
                      }`}
                    />
                    <span>{link.name}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-4 pt-4 border-t border-white/10">
                <Link
                  href="/contact"
                  prefetch={true}
                  className={`flex items-center justify-center w-full py-3.5 rounded-xl font-medium transition-all duration-300 ${
                    pathname === "/contact"
                      ? "bg-white/10 backdrop-blur-sm text-white border border-white/10"
                      : "bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/30"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  Let&apos;s Talk
                </Link>
              </div>

              {/* Decorative dots */}
              <div className="mt-4 flex justify-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/50" />
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
                <div className="w-1.5 h-1.5 rounded-full bg-pink-500/50" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-20" />
    </>
  );
}
