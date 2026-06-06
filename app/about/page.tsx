// app/about/page.tsx
"use client";

import React, { useRef, useEffect, useCallback, memo } from "react";
import Link from "next/link";
import {
  ArrowDown,
  Sparkles,
  Code2,
  Palette,
  Rocket,
  User2,
  Briefcase,
  GraduationCap,
  Heart,
  Zap,
  Coffee,
  Gamepad2,
  BookOpen,
  MapPin,
  Target,
} from "lucide-react";

// Types
interface Stat {
  icon: typeof Code2;
  value: string;
  label: string;
  color: string;
}

interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
  tech: string[];
}

interface FunFact {
  icon: typeof Coffee;
  text: string;
}

// Memoized Components
const GlowEffect = memo(() => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    const handleMouseMove = (e: MouseEvent) => {
      if (!glowRef.current) return;
      const { clientX, clientY } = e;
      const rect = glowRef.current.getBoundingClientRect();

      // Use transform for better performance
      const x = ((clientX - rect.left) / rect.width) * 100;
      const y = ((clientY - rect.top) / rect.height) * 100;

      glowRef.current.style.setProperty("--mouse-x", `${x}%`);
      glowRef.current.style.setProperty("--mouse-y", `${y}%`);
    };

    window.addEventListener("mousemove", handleMouseMove, {
      passive: true,
      signal: controller.signal,
    });

    return () => controller.abort();
  }, []);

  return (
    <div
      ref={glowRef}
      className="absolute inset-0 transition-opacity duration-300 pointer-events-none"
      style={{
        background:
          "radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(99, 102, 241, 0.15) 0%, transparent 50%)",
      }}
    />
  );
});

GlowEffect.displayName = "GlowEffect";

const StatCard = memo(({ stat }: { stat: Stat }) => {
  const Icon = stat.icon;

  return (
    <div className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:scale-105 will-change-transform">
      <div
        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
      />
      <div className="relative z-10">
        <Icon className="w-6 h-6 text-indigo-400 mb-3" />
        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
        <div className="text-sm text-gray-400">{stat.label}</div>
      </div>
    </div>
  );
});

StatCard.displayName = "StatCard";

const TimelineItem = memo(
  ({ item, index }: { item: Experience; index: number }) => (
    <div className="group relative pl-8 md:pl-12 border-l border-white/10 hover:border-indigo-500/50 transition-colors duration-300">
      {/* Timeline Dot */}
      <div className="absolute left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-indigo-500 group-hover:bg-indigo-400 transition-colors duration-300">
        <div className="absolute inset-0 rounded-full bg-indigo-500 animate-ping opacity-75" />
      </div>

      <div className="ml-4">
        <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-medium mb-3">
          {item.year}
        </span>
        <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
          {item.title}
        </h3>
        <p className="text-indigo-400 font-medium mb-3">{item.company}</p>
        <p className="text-gray-400 leading-relaxed mb-4 max-w-2xl">
          {item.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {item.tech.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 hover:border-indigo-500/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  ),
);

TimelineItem.displayName = "TimelineItem";

const FunFactItem = memo(({ fact }: { fact: FunFact }) => {
  const Icon = fact.icon;

  return (
    <li className="flex items-start gap-3 text-gray-300 group hover:text-white transition-colors">
      <Icon className="w-5 h-5 text-indigo-400 mt-0.5 flex-shrink-0 group-hover:scale-110 transition-transform" />
      <span>{fact.text}</span>
    </li>
  );
});

FunFactItem.displayName = "FunFactItem";

// Main Component
const AboutPage = () => {
  // Use CSR-only state if needed
  const [isMounted, setIsMounted] = React.useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Data
  const stats: Stat[] = [
    {
      icon: Code2,
      value: "2+",
      label: "İl Təcrübə",
      color: "from-emerald-500/20 to-emerald-600/20",
    },
    {
      icon: Rocket,
      value: "15+",
      label: "Tamamlanmış Layihə",
      color: "from-indigo-500/20 to-indigo-600/20",
    },
    {
      icon: Heart,
      value: "10+",
      label: "Məmnun Müştəri",
      color: "from-rose-500/20 to-rose-600/20",
    },
    {
      icon: GraduationCap,
      value: "∞",
      label: "Öyrənməyə Daim Hazır",
      color: "from-amber-500/20 to-amber-600/20",
    },
  ];

  const experience: Experience[] = [
    {
      year: "2024 - Hal-hazırda",
      title: "Frontend Developer",
      company: "Freelance / Remote",
      description:
        "Müasir web tətbiqlər, SaaS məhsullar və enterprise həllər hazırlayıram. Next.js 16, React 19, Node.js və PostgreSQL texnologiyaları ilə işləyirəm.",
      tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "AWS"],
    },
    {
      year: "2023 - 2024",
      title: "Frontend Developer",
      company: "Tech Company",
      description:
        "Startup mühitində sürətli prototipləmə və MVP hazırlanması. Microservices arxitekturası və cloud həllər üzərində iş.",
      tech: ["React", "Node.js", "MongoDB", "Docker"],
    },
    {
      year: "2022 - 2023",
      title: "Frontend Developer",
      company: "Digital Agency",
      description:
        "Müxtəlif sahələrdə fəaliyyət göstərən müştərilər üçün responsive və animasiyalı web interfeyslər hazırladım.",
      tech: ["React", "JavaScript", "SCSS", "Figma"],
    },
  ];

  const funFacts: FunFact[] = [
    { icon: Coffee, text: "Gündə 3 fincan qəhvə olmadan kod yaza bilmirəm" },
    { icon: Gamepad2, text: "Boş vaxtlarımda indie oyunlar oynayıram" },
    { icon: BookOpen, text: "Daim yeni texnologiyalar öyrənirəm" },
    { icon: MapPin, text: "Azərbaycan, Bakı şəhərində yaşayıram" },
    { icon: Target, text: "Minimalist və təmiz dizayn prinsiplərini sevirəm" },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Dynamic Grid Background - Using CSS mask for better performance */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 50% at 50% 0%, #000 70%, transparent 110%)",
        }}
      />

      {/* Interactive Glow Effect */}
      {isMounted && <GlowEffect />}

      {/* Floating Orbs - Using will-change for GPU acceleration */}
      <div className="absolute top-40 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse will-change-transform" />
      <div className="absolute bottom-40 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse delay-1000 will-change-transform" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] animate-pulse delay-500 will-change-transform" />

      {/* Main Content Container - Using CSS containment for better performance */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 content-visibility-auto">
        {/* Page Header */}
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <User2 className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-gray-300">Haqqımda</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-white">Mənim </span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Hekayəm
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed">
            Salam! Mən{" "}
            <span className="text-white font-semibold">Davud Qədirov</span>.
            <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent font-medium">
              {" "}
              Frontend Developer{" "}
            </span>
            olaraq, kreativ düşüncəni texniki mükəmməlliklə birləşdirirəm.
            Məqsədim – istifadəçi təcrübəsini ön planda tutan, sürətli və
            etibarlı rəqəmsal məhsullar yaratmaqdır.
          </p>
        </div>

        {/* Stats Grid - Using CSS Grid with subgrid for better alignment */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} />
          ))}
        </div>

        {/* Experience Timeline */}
        <div className="mb-24 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <div className="flex items-center gap-3 mb-12">
            <Briefcase className="w-6 h-6 text-indigo-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Təcrübə
            </h2>
          </div>

          <div className="space-y-8">
            {experience.map((item, index) => (
              <TimelineItem key={index} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Personal Info & CTA - Using CSS Container Queries */}
        <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
          {/* Fun Facts */}
          <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <Zap className="w-6 h-6 text-indigo-400" />
              <h3 className="text-2xl font-bold text-white">Sürətli Faktlar</h3>
            </div>
            <ul className="space-y-4">
              {funFacts.map((fact, index) => (
                <FunFactItem key={index} fact={fact} />
              ))}
            </ul>
          </div>

          {/* CTA Card */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-sm border border-indigo-500/30 hover:border-indigo-400/40 transition-all">
            <div className="flex items-center gap-3 mb-6">
              <Rocket className="w-6 h-6 text-indigo-400" />
              <h3 className="text-2xl font-bold text-white">
                Birgə İşləməyə Hazırsınız?
              </h3>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Yeni bir layihə üzərində işləmək, mövcud məhsulu təkmilləşdirmək
              və ya sadəcə ideyalarınızı müzakirə etmək istəyirsinizsə, mənimlə
              əlaqə saxlamaqdan çəkinməyin!
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 inline-flex items-center gap-2 will-change-transform"
              >
                <span className="relative z-10">Əlaqə Saxla</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform relative z-10 rotate-[-135deg]" />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
              </Link>

              <Link
                href="/projects"
                className="group px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:scale-105 inline-flex items-center gap-2 will-change-transform"
              >
                <span>Layihələr</span>
                <span className="text-indigo-400 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Styles */}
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

        /* Performance optimizations */
        .will-change-transform {
          will-change: transform;
        }

        .content-visibility-auto {
          content-visibility: auto;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>
    </section>
  );
};

export default AboutPage;
