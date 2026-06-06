// app/contact/page.tsx
"use client";

import React, { useRef, useEffect, useState, memo, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  Mail,
  MapPin,
  Send,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  MessageSquare,
  ArrowUpRight,
  Coffee,
  type LucideIcon,
} from "lucide-react";

// Types
interface ContactMethod {
  icon: LucideIcon;
  label: string;
  value: string;
  href: string;
  description: string;
}

interface SocialLink {
  icon: LucideIcon;
  label: string;
  href: string;
  username: string;
  color: string;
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

const ContactCard = memo(
  ({
    method,
    onCopy,
  }: {
    method: ContactMethod;
    onCopy: (value: string) => void;
  }) => {
    const Icon = method.icon;

    return (
      <a
        href={method.href}
        target={method.href.startsWith("http") ? "_blank" : undefined}
        rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
        className="group relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:scale-105 will-change-transform block"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-xl bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors">
              <Icon className="w-6 h-6 text-indigo-400" />
            </div>
            <button
              onClick={(e) => {
                e.preventDefault();
                onCopy(method.value);
              }}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
              title="Kopyala"
              type="button"
            >
              <Copy className="w-4 h-4 text-gray-400" />
            </button>
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">
            {method.label}
          </h3>
          <p className="text-gray-400 text-sm mb-2">{method.description}</p>
          <p className="text-indigo-400 font-medium text-sm">{method.value}</p>
        </div>
      </a>
    );
  },
);

ContactCard.displayName = "ContactCard";

const SocialCard = memo(({ social }: { social: SocialLink }) => {
  const Icon = social.icon;

  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative p-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:scale-105 will-change-transform flex items-center gap-4"
    >
      <div
        className={`p-3 rounded-xl bg-gradient-to-br ${social.color} bg-opacity-10 group-hover:scale-110 transition-transform`}
      >
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-white font-medium text-sm">{social.label}</h4>
        <p className="text-gray-400 text-xs truncate">{social.username}</p>
      </div>
      <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
    </a>
  );
});

SocialCard.displayName = "SocialCard";

// Main Component
const ContactPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleCopy = useCallback((value: string) => {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedField(value);
      setTimeout(() => setCopiedField(null), 2000);
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setStatus("loading");

      // Simulate form submission
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setStatus("success");
        setFormState({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      } catch {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 3000);
      }
    },
    [],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormState((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  const contactMethods: ContactMethod[] = [
    {
      icon: Mail,
      label: "Email",
      value: "davud.qedirov@example.com",
      href: "mailto:davud.qedirov@example.com",
      description: "Birbaşa email vasitəsilə əlaqə",
    },
    {
      icon: MessageSquare,
      label: "Telegram",
      value: "@davudqedirov",
      href: "https://t.me/davudqedirov",
      description: "Sürətli cavab üçün Telegram",
    },
    {
      icon: MapPin,
      label: "Ofis",
      value: "Bakı, Azərbaycan",
      href: "https://maps.google.com/?q=Baku,Azerbaijan",
      description: "Görüş təyin etmək üçün",
    },
    {
      icon: Clock,
      label: "İş Saatları",
      value: "09:00 - 18:00 (GMT+4)",
      href: "#",
      description: "Bazar ertəsi - Cümə",
    },
  ];

  const socialLinks: SocialLink[] = [
    {
      icon: MessageSquare,
      label: "GitHub",
      href: "https://github.com/davudqedirov",
      username: "@davudqedirov",
      color: "from-gray-700 to-gray-900",
    },
    {
      icon: MessageSquare,
      label: "LinkedIn",
      href: "https://linkedin.com/in/davudqedirov",
      username: "Davud Qədirov",
      color: "from-blue-600 to-blue-800",
    },
    {
      icon: MessageSquare,
      label: "Twitter",
      href: "https://twitter.com/davudqedirov",
      username: "@davudqedirov",
      color: "from-sky-400 to-sky-600",
    },
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Dynamic Grid Background */}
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

      {/* Floating Orbs */}
      <div className="absolute top-40 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[128px] animate-pulse will-change-transform" />
      <div className="absolute bottom-40 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] animate-pulse delay-1000 will-change-transform" />

      {/* Copied Toast */}
      {copiedField && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="px-4 py-2 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30 text-green-400 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Kopyalandı: {copiedField}
          </div>
        </div>
      )}

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        {/* Page Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Coffee className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-gray-300">Əlaqə</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-white">Gəlin </span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Danışaq
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed">
            Yeni bir layihə, əməkdaşlıq və ya sadəcə salam demək üçün yazın. 24
            saat ərzində cavab verəcəyəm.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Contact Methods & Social */}
          <div className="space-y-8">
            {/* Contact Methods Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactMethods.map((method, index) => (
                <ContactCard key={index} method={method} onCopy={handleCopy} />
              ))}
            </div>

            {/* Social Links */}
            <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                Sosial Media
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {socialLinks.map((social, index) => (
                  <SocialCard key={index} social={social} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div>
            <div className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all">
              <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-3">
                <Send className="w-6 h-6 text-indigo-400" />
                Mesaj Göndər
              </h3>
              <p className="text-gray-400 mb-8">
                Aşağıdakı formu doldurun, ən qısa zamanda geri dönüş edəcəm.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Ad Soyad
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      placeholder="Adınızı daxil edin"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      placeholder="email@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Mövzu
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                    placeholder="Mövzunu qeyd edin"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Mesaj
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Mesajınızı yazın..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group relative w-full px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105 inline-flex items-center justify-center gap-2 will-change-transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  <span className="relative z-10">
                    {status === "loading" ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Göndərilir...
                      </span>
                    ) : status === "success" ? (
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Göndərildi!
                      </span>
                    ) : status === "error" ? (
                      <span className="flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        Xəta baş verdi
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        Göndər
                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-24 text-center">
          <p className="text-gray-400 mb-4">və ya digər səhifələrə baxın</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/about"
              className="px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white hover:border-indigo-500/30 transition-all inline-flex items-center gap-2"
            >
              Haqqımda
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 text-gray-300 hover:text-white hover:border-indigo-500/30 transition-all inline-flex items-center gap-2"
            >
              Layihələr
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Global Styles */}
      <style jsx global>{`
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

        .will-change-transform {
          will-change: transform;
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

export default ContactPage;
