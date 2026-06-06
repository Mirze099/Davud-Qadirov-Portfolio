// app/projects/page.tsx
"use client";

import React, { useRef, useEffect, useCallback, memo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Sparkles,
  ExternalLink,
  Search,
  Code2,
  Palette,
  Rocket,
  Zap,
  Star,
  Clock,
  Users,
  TrendingUp,
  Layers,
  Globe,
  Smartphone,
  ShoppingCart,
  Cloud,
  type LucideIcon,
} from "lucide-react";

// Types
interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  category: "frontend" | "fullstack" | "mobile" | "ecommerce" | "saas";
  tech: string[];
  features: string[];
  stats?: {
    users?: string;
    performance?: string;
    rating?: string;
  };
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  featured: boolean;
  status: "completed" | "in-progress" | "maintenance";
  completionDate: string;
}

interface Category {
  id: string;
  label: string;
  icon: LucideIcon;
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

const ProjectCard = memo(
  ({ project, index }: { project: Project; index: number }) => {
    const [isHovered, setIsHovered] = useState(false);

    const getStatusColor = (status: Project["status"]): string => {
      switch (status) {
        case "completed":
          return "text-emerald-400 bg-emerald-500/10";
        case "in-progress":
          return "text-amber-400 bg-amber-500/10";
        case "maintenance":
          return "text-blue-400 bg-blue-500/10";
        default:
          return "text-gray-400 bg-gray-500/10";
      }
    };

    const getStatusText = (status: Project["status"]): string => {
      switch (status) {
        case "completed":
          return "Tamamlandı";
        case "in-progress":
          return "Davam edir";
        case "maintenance":
          return "Dəstəklənir";
        default:
          return status;
      }
    };

    return (
      <div
        className="group relative rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
        style={{
          animationDelay: `${index * 150}ms`,
          animation: `fadeInUp 0.6s ease-out ${index * 150}ms both`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Featured Badge - kartın üstündə */}
        {project.featured && (
          <div className="absolute top-4 right-4 z-20">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-400 text-xs font-medium border border-amber-500/30 backdrop-blur-sm">
              <Star className="w-3 h-3 fill-current" />
              Seçilmiş
            </span>
          </div>
        )}

        {/* Project Image */}
        <div className="relative h-48 md:h-56 overflow-hidden">
          <div
            className={`absolute inset-0 bg-gradient-to-br ${getGradient(
              project.category,
            )} opacity-30 group-hover:opacity-50 transition-opacity duration-500`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />

          {/* Project Preview Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-4">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-sm text-white font-medium">
                  {project.title}
                </span>
              </div>
              {project.stats && (
                <div className="flex items-center justify-center gap-4 md:gap-6 text-white/80">
                  {project.stats.users && (
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{project.stats.users}</span>
                    </div>
                  )}
                  {project.stats.performance && (
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4" />
                      <span className="text-sm">
                        {project.stats.performance}
                      </span>
                    </div>
                  )}
                  {project.stats.rating && (
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4" />
                      <span className="text-sm">{project.stats.rating}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Hover Overlay */}
          <div
            className={`absolute inset-0 bg-indigo-600/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="flex items-center gap-3">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white text-[#0a0a0f] font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm"
                >
                  <Globe className="w-4 h-4" />
                  Demo
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105 flex items-center gap-2 text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Kod
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Project Info */}
        <div className="p-5 md:p-6">
          {/* Status Badge */}
          <div className="flex items-center justify-between mb-3">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                project.status,
              )}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {getStatusText(project.status)}
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
            {project.title}
          </h3>

          <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3">
            {project.description}
          </p>

          {/* Features */}
          {project.features.length > 0 && (
            <div className="mb-4">
              <h4 className="text-xs font-semibold text-indigo-400 mb-2 flex items-center gap-2">
                <Zap className="w-3.5 h-3.5" />
                Əsas Xüsusiyyətlər
              </h4>
              <ul className="grid grid-cols-1 gap-1.5">
                {project.features.slice(0, 3).map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 text-xs text-gray-300"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.slice(0, 4).map((tech, techIndex) => (
              <span
                key={techIndex}
                className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-300 hover:border-indigo-500/30 hover:text-white transition-all"
              >
                {tech}
              </span>
            ))}
            {project.tech.length > 4 && (
              <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400">
                +{project.tech.length - 4}
              </span>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <div className="flex items-center gap-1.5 text-xs text-gray-400">
              <Clock className="w-3.5 h-3.5" />
              {project.completionDate}
            </div>
            <Link
              href={`/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-medium transition-colors group/link text-sm"
            >
              Ətraflı
              <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    );
  },
);

ProjectCard.displayName = "ProjectCard";

const CategoryFilter = memo(
  ({
    categories,
    activeCategory,
    onSelect,
  }: {
    categories: Category[];
    activeCategory: string;
    onSelect: (id: string) => void;
  }) => (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {categories.map((category) => {
        const Icon = category.icon;
        const isActive = activeCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            type="button"
            className={`group relative inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300
              ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 hover:border-white/20"
              }`}
          >
            <Icon
              className={`w-4 h-4 ${isActive ? "text-white" : "text-indigo-400"}`}
            />
            {category.label}
            {isActive && (
              <div className="absolute inset-0 bg-indigo-600 rounded-full blur-xl opacity-50" />
            )}
          </button>
        );
      })}
    </div>
  ),
);

CategoryFilter.displayName = "CategoryFilter";

// Utility
const getGradient = (category: string): string => {
  switch (category) {
    case "frontend":
      return "from-indigo-600/30 to-blue-600/30";
    case "fullstack":
      return "from-purple-600/30 to-pink-600/30";
    case "mobile":
      return "from-emerald-600/30 to-teal-600/30";
    case "ecommerce":
      return "from-orange-600/30 to-red-600/30";
    case "saas":
      return "from-cyan-600/30 to-blue-600/30";
    default:
      return "from-indigo-600/30 to-purple-600/30";
  }
};

// Main Component
const ProjectsPage = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const categories: Category[] = [
    {
      id: "all",
      label: "Hamısı",
      icon: Layers,
      color: "from-indigo-500 to-purple-500",
    },
    {
      id: "frontend",
      label: "Frontend",
      icon: Palette,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "fullstack",
      label: "Full Stack",
      icon: Code2,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "mobile",
      label: "Mobile",
      icon: Smartphone,
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: "ecommerce",
      label: "E-Commerce",
      icon: ShoppingCart,
      color: "from-orange-500 to-red-500",
    },
    {
      id: "saas",
      label: "SaaS",
      icon: Cloud,
      color: "from-cyan-500 to-blue-500",
    },
  ];

  const projects: Project[] = [
    {
      id: "sum-tekstil",
      title: "Sum Tekstil MMC",
      description:
        "Sum Tekstil üçün hazırlanmış full-stack korporativ veb sayt. Məhsulların təqdimatı və brend imicinin gücləndirilməsinə fokuslanıb.",
      longDescription:
        "Bu layihədə backend API dizaynı, data idarəetməsi və server-side logic qurulmuşdur. Eyni zamanda responsive və performanslı frontend interfeys hazırlanmışdır.",
      image: "/sumtekstil.png",
      category: "fullstack",
      tech: ["React", "Node.js", "MongoDB", "Tailwind", "Express.js"],
      features: [
        "Dynamic məhsul idarəetməsi",
        "Admin panel",
        "Responsive UI",
        "API əsaslı data sistemi",
        "SEO optimizasiya",
      ],
      stats: {
        performance: "95+",
      },
      links: {
        live: "https://sumtekstil.az/",
        github: "https://github.com/Sakiff/sumsafety",
      },
      featured: true,
      status: "completed",
      completionDate: "2025",
    },
    {
      id: "imperia-groups",
      title: "Imperia Groups MMC",
      description:
        "İT xidmətləri təqdim edən Imperia Groups üçün hazırlanmış modern korporativ veb sayt.",
      longDescription:
        "Layihə frontend yönümlüdür və şirkətin xidmətlərini aydın və vizual olaraq cəlbedici şəkildə təqdim edir. UI/UX və animasiyalar əsas fokus olub.",
      image: "/imperia.png",
      category: "frontend",
      tech: ["React", "Tailwind", "Framer Motion", "EmailJS"],
      features: [
        "Modern UI/UX dizayn",
        "Animasiyalı keçidlər",
        "Responsive layout",
        "Contact form inteqrasiyası",
        "Performans optimizasiya",
      ],
      links: {
        live: "https://imperiagroups.az/",
        github: "https://github.com/Sakiff/ImperiaTech",
      },
      featured: true,
      status: "completed",
      completionDate: "2025",
    },
    {
      id: "dev-events",
      title: "Dev Events Platform",
      description:
        "Developerlər üçün hackathon, meetup və konfransları tapmaq üçün platforma.",
      longDescription:
        "DevEvents tətbiqi developer icması üçün mərkəzi hub rolunu oynayır. Eventlərin siyahılanması, filtrlənməsi və paylaşılması üçün hazırlanıb.",
      image: "/devevents.png",
      category: "fullstack",
      tech: ["Next.js 16", "Tailwind", "Cloudinary", "MongoDB", "REST API"],
      features: [
        "Event listing sistemi",
        "Filter və search",
        "Cloudinary media upload",
        "Fullstack architecture",
        "Responsive design",
      ],
      links: {
        live: "https://devevents-mocha.vercel.app/",
        github: "https://github.com/Mirze099/Dev-events-Nextjs16-Project",
      },
      featured: true,
      status: "completed",
      completionDate: "2025",
    },
    {
      id: "bizpro-media",
      title: "BizPro Media",
      description:
        "Media kontent təqdimatı üçün hazırlanmış frontend template layihəsi.",
      longDescription:
        "HTML və CSS ilə hazırlanmış bu layihə responsive dizayn və strukturlaşdırılmış layout üzərində fokuslanır.",
      image: "/bizpro.png",
      category: "frontend",
      tech: ["HTML5", "CSS3", "Responsive Design"],
      features: [
        "Clean layout",
        "Responsive dizayn",
        "Static frontend",
        "Media showcase",
      ],
      links: {
        live: "https://bizpromedia.netlify.app/",
        github: "https://github.com/Mirze099?tab=repositories",
      },
      featured: false,
      status: "completed",
      completionDate: "2024",
    },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "all" || project.category === activeCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tech.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0f]">
      {/* Grid Background */}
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

      {/* Interactive Glow */}
      {isMounted && <GlowEffect />}

      {/* Floating Orbs */}
      <div className="absolute top-20 -right-20 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-20 -left-20 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[150px] animate-pulse" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6">
            <Rocket className="w-4 h-4 text-indigo-400" />
            <span className="text-sm text-gray-300">Portfolio</span>
            <Sparkles className="w-4 h-4 text-indigo-400" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-white">Son </span>
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Layihələr
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed">
            Hər bir layihə – unikal bir hekayə, texniki mükəmməllik və kreativ
            yanaşmanın birləşməsidir. Aşağıda ən son işlərimi kəşf edin.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-12">
          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Layihə, texnologiya axtar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  type="button"
                  aria-label="Axtarışı təmizlə"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
          <CategoryFilter
            categories={categories}
            activeCategory={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        {/* Projects Grid - 2 sütun */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/5 border border-white/10 mb-6">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Layihə tapılmadı
            </h3>
            <p className="text-gray-400">
              Axtarış kriteriyalarınızı dəyişməyə çalışın
            </p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <div className="p-8 md:p-12 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 backdrop-blur-sm border border-indigo-500/30 max-w-3xl mx-auto">
            <Zap className="w-12 h-12 text-indigo-400 mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Yeni Layihəniz Varmı?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto leading-relaxed">
              İdeyanızı reallığa çevirmək üçün birgə işləyək. Ən müasir
              texnologiyalarla kreativ həllər təqdim edirəm.
            </p>
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/25 hover:scale-105"
            >
              <span className="relative z-10">Əlaqə Saxla</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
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

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-gradient {
          animation: gradient 6s ease infinite;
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

export default ProjectsPage;
