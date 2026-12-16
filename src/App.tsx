import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BatteryCharging,
  Briefcase,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Sparkles,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";
import { CinematicIntro } from "./CinematicIntro";

type Lang = "pt" | "en";
type Category = "all" | "energy" | "erp";
type ViewMode = "intro" | "repo";

interface Project {
  id: string;
  category: "energy" | "erp";
  badge: { pt: string; en: string };
  title: string;
  subtitle: { pt: string; en: string };
  description: { pt: string; en: string };
  highlights: { pt: string[]; en: string[] };
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
  icon: React.ElementType;
  accent: string;
}

const PROJECTS: Project[] = [
  {
    id: "solar-forge-saas",
    category: "energy",
    badge: { pt: "Produção e Energy Tech", en: "Production and Energy Tech" },
    title: "SolarForge: Engenharia e ERP Solar SaaS",
    subtitle: {
      pt: "Plataforma SaaS multi-tenant para dimensionamento fotovoltaico, orçamento e gestão operacional",
      en: "Multi-tenant SaaS platform for solar sizing, quoting, and operational management"
    },
    repoUrl: "https://github.com/4st4C/solar-forge-saas",
    liveUrl: "https://solar-forge-saas.vercel.app/comercial",
    description: {
      pt: "Sistema web para integradoras solares com cálculo técnico em 6 topologias (On-Grid, Híbrido com baterias LFP, Retrofit e Off-Grid), lista de materiais automática, propostas em PDF, esteira de 10 departamentos e financeiro.",
      en: "Web platform for solar integrators with technical sizing across 6 topologies (On-Grid, Hybrid with LFP batteries, Retrofit, and Off-Grid), automated BOM, PDF quotes, 10-department workflow, and financials."
    },
    highlights: {
      pt: [
        "Motor para 6 topologias com validação MPPT, overload e múltiplos inversores",
        "Esteira em 10 setores com fila Round-Robin e proposta PDF personalizável",
        "Controle financeiro, isolamento por setor e vitrine em /comercial"
      ],
      en: [
        "Engine for 6 topologies with MPPT and overload checks plus multi-inverter support",
        "10-department workflow with Round-Robin engineering queue and custom PDF quotes",
        "Financial control, role and department isolation, and /comercial showcase"
      ]
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Vite", "Supabase"],
    icon: Sun,
    accent: "amber"
  },
  {
    id: "hybrid-bess-ems",
    category: "energy",
    badge: { pt: "Otimização MILP & Física", en: "MILP & Transient Physics" },
    title: "Hybrid BESS EMS Optimizer",
    subtitle: {
      pt: "Despacho ótimo energético e validação de transitórios indutivos",
      en: "Optimal energy dispatch & inductive transient validation engine",
    },
    description: {
      pt: "Motor matemático de programação linear inteira mista (MILP) para redução de custos tarifários e corte de demanda na ponta, acoplado à verificação de corrente de partida de motores em modo EPS.",
      en: "Mixed-Integer Linear Programming (MILP) engine for tariff arbitrage and peak shaving, coupled with motor inrush current validation during off-grid EPS transitions.",
    },
    highlights: {
      pt: [
        "Otimização horária de carga/descarga de baterias LFP",
        "Simulação de queda de tensão na partida de cargas indutivas",
        "Dashboard interativo de curvas de potência e SoC",
      ],
      en: [
        "Hourly LFP battery charge/discharge optimization",
        "Voltage sag simulation under inductive motor startup",
        "Interactive power curve and State-of-Charge dashboard",
      ],
    },
    stack: ["Python", "PuLP / MILP", "React", "TypeScript", "Docker"],
    repoUrl: "https://github.com/4st4C/hybrid-bess-ems-optimizer",
    liveUrl: "https://hybrid-bess-ems-optimizer.vercel.app",
    icon: BatteryCharging,
    accent: "from-cyan-500/20 to-teal-500/5",
  },
  {
    id: "gridtech-portal",
    category: "energy",
    badge: { pt: "Ao Vivo na Vercel • B2B", en: "Live on Vercel • B2B" },
    title: "GridTech Engineering Portal",
    subtitle: {
      pt: "Vitrine institucional B2B e simulador dinâmico de Payback / CAPEX",
      en: "B2B engineering showcase with dynamic Payback / CAPEX simulator",
    },
    description: {
      pt: "Portal comercial de engenharia elétrica para usinas industriais e armazenamento BESS, equipado com calculadora instantânea de viabilidade financeira para consumidores Grupo A e Grupo B.",
      en: "Commercial electrical engineering portal for industrial solar plants and BESS storage, featuring an instant financial feasibility calculator for Group A & B tariffs.",
    },
    highlights: {
      pt: [
        "Simulador interativo de economia anual, CAPEX e TIR",
        "Arquitetura responsiva de alta conversão e CI/CD na Vercel",
        "Design system corporativo equilibrado em azul-petróleo",
      ],
      en: [
        "Interactive annual savings, CAPEX, and IRR estimator",
        "High-conversion responsive SPA with Vercel CI/CD",
        "Balanced slate-teal corporate design system",
      ],
    },
    stack: ["React 18", "TypeScript", "Vite", "Tailwind CSS", "Vercel"],
    repoUrl: "https://github.com/4st4C/gridtech-engineering-portal",
    liveUrl: "https://gridtech-engineering-portal.vercel.app",
    icon: Zap,
    accent: "from-emerald-500/20 to-teal-500/5",
  },
  {
    id: "multibranch-erp",
    category: "erp",
    badge: { pt: "Controladoria & DRE", en: "Financial Controllership" },
    title: "MultiBranch Cashflow ERP",
    subtitle: {
      pt: "Consolidação financeira multi-filiais com DRE Gerencial em tempo real",
      en: "Multi-branch financial controllership with real-time P&L (DRE)",
    },
    description: {
      pt: "Sistema de gestão financeira para grupos empresariais com visão consolidada e por filial, apuração automática de EBITDA, controle orçamentário por centro de custo e alertas de runway.",
      en: "Financial management ERP for multi-branch enterprises with consolidated/unit views, automated EBITDA calculation, cost-center budget tracking, and liquidity alerts.",
    },
    highlights: {
      pt: [
        "DRE Gerencial automática (Receita Bruta ao Lucro Líquido)",
        "Gatilhos de alerta preventivo em 85% e 100% do orçamento",
        "API REST em Laravel 13 + MySQL 8 conteinerizada",
      ],
      en: [
        "Automated P&L statement from Gross Revenue to Net Income",
        "Preventive budget alerts at 85% and 100% thresholds",
        "Containerized Laravel 13 + MySQL 8 REST API",
      ],
    },
    stack: ["PHP 8.3", "Laravel", "MySQL 8", "React", "Docker Compose"],
    repoUrl: "https://github.com/4st4C/multibranch-cashflow-erp",
    liveUrl: "https://multibranch-cashflow-erp.vercel.app",
    icon: Layers,
    accent: "from-sky-500/20 to-indigo-500/5",
  },
  {
    id: "mei-ledger",
    category: "erp",
    badge: { pt: "Automação Fiscal PJ", en: "Tax & Ledger Automation" },
    title: "MEI Ledger Reconciler",
    subtitle: {
      pt: "Conciliação bancária automatizada e monitor de teto anual MEI",
      en: "Automated bank reconciliation & annual revenue cap monitor",
    },
    description: {
      pt: "Ferramenta de auditoria financeira para prestadores PJ/MEI que cruza extratos bancários com notas fiscais emitidas, controla guias DAS mensais e projeta o limite anual de faturamento.",
      en: "Financial auditing tool for independent contractors that matches bank statements against invoices, tracks monthly DAS tax slips, and forecasts annual revenue limits.",
    },
    highlights: {
      pt: [
        "Motor de conciliação entre razão contábil e extrato",
        "Projeção linear de desenquadramento do teto de R$ 81.000",
        "Separação clara entre despesas operacionais e pró-labore",
      ],
      en: [
        "Matching engine between cash ledger and bank statements",
        "Linear threshold projection for the R$ 81k annual cap",
        "Clear separation of operational OPEX and owner draws",
      ],
    },
    stack: ["REST API", "React", "TypeScript", "Tailwind CSS", "Docker"],
    repoUrl: "https://github.com/4st4C/mei-ledger-reconciler",
    liveUrl: "https://mei-ledger-reconciler.vercel.app",
    icon: Database,
    accent: "from-teal-500/20 to-sky-500/5",
  },
];

function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0F1C26]/90 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-teal-500/50 hover:shadow-[0_12px_40px_-15px_rgba(20,184,166,0.28)] ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(45, 212, 191, 0.13), transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

export default function App() {
  const getInitialView = (): ViewMode => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "repositorio" || window.location.pathname.includes("repositorio")) {
      return "repo";
    }
    return "intro";
  };

  const [view, setView] = useState<ViewMode>(getInitialView);
  const [lang, setLang] = useState<Lang>("pt");
  const [filter, setFilter] = useState<Category>("all");
  const [scrollProgress, setScrollProgress] = useState(0);

  function switchView(target: ViewMode) {
    setView(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const url = target === "repo" ? "/repositorio" : "/";
    window.history.pushState({}, "", url);
  }

  useEffect(() => {
    const onPopState = () => setView(getInitialView());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [view]);

  if (view === "intro") {
    return (
      <CinematicIntro
        lang={lang}
        setLang={setLang}
        onEnterRepo={() => switchView("repo")}
      />
    );
  }

  const filteredProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#09121A] text-slate-100 relative overflow-x-hidden flex flex-col">
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-300 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="fixed inset-0 bg-tech-grid pointer-events-none" />
      <div className="fixed -top-40 -left-40 w-[540px] h-[540px] rounded-full bg-teal-500/10 blur-[130px] pointer-events-none" />
      <div className="fixed bottom-0 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#09121A]/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => switchView("intro")}
            className="flex items-center gap-3 group text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center text-slate-950 font-extrabold text-sm shadow-md group-hover:scale-105 transition">
              AC
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-white block leading-none">
                Arthur Costa
              </span>
              <span className="text-[11px] text-teal-400 font-mono">
                @4st4C • Eng. & Dev
              </span>
            </div>
          </button>

          <div className="flex items-center p-1 rounded-xl bg-[#0F1C26] border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => switchView("intro")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-teal-400" />
              <span>{lang === "pt" ? "Introdução" : "Story Intro"}</span>
            </button>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-500 text-slate-950 font-bold shadow-sm"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{lang === "pt" ? "Repositório" : "Repository"}</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "pt" ? "en" : "pt")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 hover:border-teal-500/50 px-2.5 py-1.5 text-xs font-mono text-slate-200 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-teal-400" />
              {lang === "pt" ? "EN" : "PT"}
            </button>
            <a
              href="https://github.com/4st4C"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0F1C26] hover:border-teal-400/60 text-slate-200 font-semibold text-xs px-3 py-1.5 transition"
            >
              <FolderGit2 className="w-3.5 h-3.5 text-teal-400" />
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 cinema-enter">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                {lang === "pt"
                  ? "Engenharia Elétrica (UEM) + Software Full-Stack (ADS)"
                  : "Electrical Engineering (UEM) + Full-Stack Software (ADS)"}
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                Arthur Figueiredo da Costa
                <span className="block mt-2 bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent text-2xl sm:text-3xl font-bold">
                  {lang === "pt"
                    ? "Repositório Técnico & Sistemas em Produção"
                    : "Technical Repository & Production Systems"}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {lang === "pt"
                  ? "Desenvolvedor Full-Stack com 3 anos de experiência e graduando em Engenharia Elétrica pela Universidade Estadual de Maringá (UEM). Construo plataformas de dimensionamento solar/BESS, motores de otimização matemática, ERPs financeiros e arquiteturas orientadas a dados."
                  : "Full-Stack Developer with 3 years of experience and senior Electrical Engineering student at State University of Maringá (UEM). I build solar/BESS sizing platforms, mathematical optimization engines, financial ERPs, and data-driven web systems."}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-slate-400 font-mono">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-teal-400" /> Maringá: PR, Brasil
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-teal-400" /> React • TypeScript • PHP/Laravel • Python • SQL
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 cinema-enter-delay-1">
              <div className="rounded-2xl border border-slate-800 bg-[#0D1821]/95 p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">arthur@uem-eng:~$/profile.json</span>
                </div>

                <pre className="mt-4 text-xs font-mono leading-relaxed text-slate-300 overflow-x-auto">
{`{
  "name": "Arthur Figueiredo da Costa",
  "handle": "4st4C",
  "degrees": [
    "B.Sc. Electrical Engineering (UEM)",
    "Technologist in Systems Analysis (UniCV)"
  ],
  "core_domains": [
    "Hybrid PV & BESS Sizing",
    "MILP Dispatch & Control Systems",
    "Full-Stack Web & ERP Architecture"
  ]
}`}
                </pre>

                <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-slate-900/90 p-3 border border-slate-800/80">
                    <span className="text-lg font-extrabold text-teal-300 block">3+</span>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">
                      {lang === "pt" ? "Anos Dev" : "Years Dev"}
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-3 border border-slate-800/80">
                    <span className="text-lg font-extrabold text-emerald-300 block">5</span>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">
                      {lang === "pt" ? "Sistemas" : "Systems"}
                    </span>
                  </div>
                  <div className="rounded-xl bg-slate-900/90 p-3 border border-slate-800/80">
                    <span className="text-lg font-extrabold text-cyan-300 block">2</span>
                    <span className="text-[10px] text-slate-400 uppercase font-mono">
                      {lang === "pt" ? "Graduações" : "Degrees"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projetos" className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
                {lang === "pt" ? "// Portfólio Selecionado" : "// Selected Portfolio"}
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
                {lang === "pt" ? "Engenharia & Sistemas em Produção" : "Engineering & Production Systems"}
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[#0F1C26] border border-slate-800 text-xs font-medium">
              {[
                { id: "all", label: lang === "pt" ? "Todos (5)" : "All (5)" },
                { id: "energy", label: lang === "pt" ? "Energia & BESS" : "Energy & BESS" },
                { id: "erp", label: lang === "pt" ? "ERP & Finanças" : "ERP & Finance" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as Category)}
                  className={`px-3.5 py-2 rounded-lg transition cursor-pointer ${
                    filter === tab.id
                      ? "bg-teal-500 text-slate-950 font-bold shadow-sm"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((proj) => {
              const Icon = proj.icon;
              return (
                <SpotlightCard key={proj.id} className="p-6 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${proj.accent} border border-teal-500/30 text-teal-300`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-[11px] font-mono text-teal-300">
                        {proj.badge[lang]}
                      </span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold text-white">{proj.title}</h3>
                    <p className="mt-1 text-xs font-medium text-teal-300/90">{proj.subtitle[lang]}</p>
                    <p className="mt-3 text-xs text-slate-300 leading-relaxed">{proj.description[lang]}</p>

                    <ul className="mt-4 space-y-1.5 text-xs text-slate-400">
                      {proj.highlights[lang].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-teal-400 mt-0.5">▹</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md bg-slate-900/90 border border-slate-800 text-[11px] font-mono text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold">
                      {proj.repoUrl && (
                        <a
                          href={proj.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-slate-200 hover:text-teal-300 transition"
                        >
                          <FolderGit2 className="w-3.5 h-3.5 text-teal-400" />
                          {lang === "pt" ? "Código-Fonte" : "Source Code"}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          {lang === "pt" ? "Acessar Demo" : "Live Demo"}
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        <section id="stack" className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70">
          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
              {lang === "pt" ? "// Competências Multidisciplinares" : "// Multidisciplinary Capabilities"}
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              {lang === "pt" ? "Interseção entre Código e Engenharia" : "Where Software Meets Power Engineering"}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <SpotlightCard className="p-6">
              <Code2 className="w-6 h-6 text-teal-400" />
              <h3 className="mt-4 text-base font-bold text-white">Frontend & UI Engineering</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {lang === "pt"
                  ? "Interfaces reativas, visualização de curvas energéticas, dashboards financeiros e aplicações responsivas de alta performance."
                  : "Reactive interfaces, energy curve visualization, financial dashboards, and high-performance responsive web apps."}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-teal-200">
                {["React", "TypeScript", "JavaScript", "Tailwind CSS", "Vite", "HTML5/CSS3"].map((s) => (
                  <span key={s} className="px-2 py-1 rounded bg-teal-500/10 border border-teal-500/20">
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <Database className="w-6 h-6 text-emerald-400" />
              <h3 className="mt-4 text-base font-bold text-white">Backend, Dados & DevOps</h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {lang === "pt"
                  ? "APIs RESTful, modelagem relacional complexa, otimização de consultas SQL, integração com ERPs e ambientes conteinerizados."
                  : "RESTful APIs, relational modeling, SQL query optimization, ERP integrations, and containerized deployments."}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-emerald-200">
                {["PHP / Laravel", "Node.js", "Python", "MySQL", "Supabase", "Docker", "Git"].map((s) => (
                  <span key={s} className="px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <h3 className="mt-4 text-base font-bold text-white">
                {lang === "pt" ? "Engenharia Elétrica & Controle" : "Electrical & Control Systems"}
              </h3>
              <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                {lang === "pt"
                  ? "Dimensionamento fotovoltaico e BESS, análise de sinais e sistemas, controle PID embarcado e projetos elétricos."
                  : "Photovoltaic & BESS sizing, signals and systems analysis, embedded PID control, and electrical CAD."}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[11px] text-cyan-200">
                {["MATLAB", "AutoCAD", "ESP32 / Arduino", "Proteus", "PV + BESS", "PID Control"].map((s) => (
                  <span key={s} className="px-2 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                    {s}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </section>

        <section id="trajetoria" className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-800/70">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-teal-300 font-mono text-xs uppercase">
                <Briefcase className="w-4 h-4" />
                <span>{lang === "pt" ? "Experiência Profissional" : "Work Experience"}</span>
              </div>

              <div className="space-y-5 border-l-2 border-slate-800 pl-5">
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-teal-400 ring-4 ring-[#09121A]" />
                  <span className="text-[11px] font-mono text-teal-300">2025: 2026 • Maringá, PR</span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    {lang === "pt"
                      ? "Desenvolvimento de Software & TI: Elevo Energy"
                      : "Software Development & IT: Elevo Energy"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {lang === "pt"
                      ? "Desenvolvimento da plataforma Elevo System (dimensionamento fotovoltaico híbrido e BESS com NASA POWER API), consultas analíticas em MySQL e suporte técnico ao ERP Accion SEVEN."
                      : "Developed Elevo System (hybrid PV & BESS sizing platform with NASA POWER API), analytical MySQL queries, and Accion SEVEN ERP technical support."}
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-slate-600 ring-4 ring-[#09121A]" />
                  <span className="text-[11px] font-mono text-slate-400">2023: 2025 • 2 Anos</span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    {lang === "pt"
                      ? "Desenvolvedor Web Full-Stack: Sciencedex"
                      : "Full-Stack Web Developer: Sciencedex"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {lang === "pt"
                      ? "Construção de plataforma web de consultoria para análise de solos agrícolas e interfaces front-end para telemetria de estações meteorológicas."
                      : "Built a web consulting platform for agricultural soil analysis and front-end interfaces for weather station telemetry."}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-emerald-300 font-mono text-xs uppercase">
                <GraduationCap className="w-4 h-4" />
                <span>{lang === "pt" ? "Formação Acadêmica" : "Education"}</span>
              </div>

              <div className="space-y-5 border-l-2 border-slate-800 pl-5">
                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-emerald-400 ring-4 ring-[#09121A]" />
                  <span className="text-[11px] font-mono text-emerald-300">
                    {lang === "pt" ? "Conclusão Fev/2027 • UEM" : "Graduation Feb/2027 • UEM"}
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    {lang === "pt"
                      ? "Bacharelado em Engenharia Elétrica: Universidade Estadual de Maringá"
                      : "B.Sc. in Electrical Engineering: State University of Maringá"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {lang === "pt"
                      ? "TCC e estágio curricular defendidos. Ênfase em sistemas de energia, controle PID embarcado (ESP32), sinais e sistemas lineares e geração distribuída."
                      : "Undergraduate thesis and mandatory internship defended. Focus on power systems, embedded PID control (ESP32), linear signals & systems, and distributed generation."}
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-slate-600 ring-4 ring-[#09121A]" />
                  <span className="text-[11px] font-mono text-slate-400">2025 • UniCV</span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    {lang === "pt"
                      ? "Tecnólogo em Análise e Desenvolvimento de Sistemas"
                      : "Associate Degree in Systems Analysis & Development"}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {lang === "pt"
                      ? "Engenharia de software, arquitetura web, bancos de dados relacionais e desenvolvimento orientado a objetos."
                      : "Software engineering, web architecture, relational databases, and object-oriented development."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#070E14]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <strong className="text-slate-200">Arthur Figueiredo da Costa</strong> • Maringá, Paraná, Brasil
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a
              href="https://github.com/4st4C"
              target="_blank"
              rel="noreferrer"
              className="hover:text-teal-300 transition inline-flex items-center gap-1.5"
            >
              <FolderGit2 className="w-3.5 h-3.5" /> github.com/4st4C
            </a>
            <button
              type="button"
              onClick={() => switchView("intro")}
              className="hover:text-teal-300 transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              {lang === "pt" ? "Rever Apresentação" : "Replay Intro"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
