"use client";

import React, { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowDown, X, Sparkles, Code2, Palette, Rocket } from "lucide-react";

const Hero = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  // Mouse move ilə interaktiv işıq effekti
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      const { clientX, clientY } = e;
      const { width, height, left, top } =
        glowRef.current.getBoundingClientRect();
      const x = (clientX - left) / width;
      const y = (clientY - top) / height;

      glowRef.current.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Floating badges üçün məlumatlar
  const techStack = [
    {
      icon: Code2,
      label: "Next.js 15",
      color: "from-emerald-500/20 to-emerald-600/20",
    },
    {
      icon: Palette,
      label: "TypeScript",
      color: "from-blue-500/20 to-blue-600/20",
    },
    {
      icon: Rocket,
      label: "Tailwind",
      color: "from-cyan-500/20 to-cyan-600/20",
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      {/* Interactive Glow Effect */}
      <div
        ref={glowRef}
        className="absolute inset-0 transition-all duration-300"
      />

      {/* Floating Orbs - Navbar ilə uyğun rənglər */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] animate-pulse delay-500" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 min-h-screen flex flex-col justify-center">
        {/* Animated Status Badge */}
        <div className="mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-sm text-gray-300">Available for work</span>
            <Sparkles className="w-4 h-4 text-indigo-400 ml-1" />
          </div>
        </div>

        {/* Hero Title - Gradient Text */}
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight">
            <span className="text-white">Crafting </span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Digital
            </span>
            <br />
            <span className="text-white">Experiences</span>
          </h1>
        </div>

        {/* Description */}
        <div className="mt-6 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
            Salam, mən{" "}
            <span className="text-white font-semibold">Davud Qədirov</span>.
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-medium">
              {" "}
              Full-stack developer{" "}
            </span>
            olaraq müasir və performanslı web tətbiqlər hazırlayıram.
            İdeyalarınızı real məhsullara çevirmək üçün buradayam.
          </p>
        </div>

        {/* Tech Stack Floating Badges */}
        <div className="mt-8 flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          {techStack.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r ${tech.color} backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105`}
              >
                <Icon className="w-4 h-4 text-gray-300 group-hover:text-white transition-colors" />
                <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  {tech.label}
                </span>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-all duration-300" />
              </div>
            );
          })}
        </div>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-wrap gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <Link
            href="/projects"
            className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2">
              Layihələrə bax
              <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
          </Link>

          <Link
            href="/contact"
            className="group px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-105"
          >
            <span className="flex items-center gap-2">
              Əlaqə
              <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">
                →
              </span>
            </span>
          </Link>
        </div>

        {/* Social Links */}
        <div className="mt-16 flex items-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
          <span className="text-sm text-gray-500">Follow me:</span>
          <div className="flex gap-3">
            {[{ icon: X, href: "https://x.com", label: "X" }].map(
              (social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:scale-110"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              },
            )}
          </div>
        </div>

        {/* Scroll Indicator - Animated */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-700">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-wider">
              Scroll
            </span>
            <div className="w-px h-12 bg-gradient-to-b from-indigo-500 to-transparent animate-bounce" />
          </div>
        </div>
      </div>

      {/* CSS Animation Keyframes (Global styles əlavə etməlisən) */}
      <style jsx>{`
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        .animate-gradient {
          animation: gradient 6s ease infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
