import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Briefcase,
  ChevronRight,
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
  Pause,
  Play,
  Sparkles,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";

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
    id: "elevo-system",
    category: "energy",
    badge: { pt: "Produção • Energy Tech", en: "Production • Energy Tech" },
    title: "Elevo System (Hybrid PV & BESS Sizer)",
    subtitle: {
      pt: "Plataforma full-stack de dimensionamento fotovoltaico híbrido e armazenamento",
      en: "Full-stack hybrid photovoltaic & battery storage sizing platform",
    },
    description: {
      pt: "Sistema corporativo integrado à API NASA POWER para coleta de irradiância solar e temperatura em municípios brasileiros, calculando perfis de carga, autossuficiência e despacho energético.",
      en: "Enterprise platform integrated with NASA POWER API to fetch solar irradiance and temperature across Brazilian municipalities, computing load profiles, self-sufficiency, and dispatch.",
    },
    highlights: {
      pt: [
        "Integração geoespacial com NASA POWER API em tempo real",
        "Modelagem de sistemas híbridos On-Grid + BESS",
        "Banco de dados relacional e autenticação via Supabase",
      ],
      en: [
        "Real-time geospatial integration with NASA POWER API",
        "Hybrid On-Grid + BESS sizing engine",
        "Relational database and auth powered by Supabase",
      ],
    },
    stack: ["React", "TypeScript", "Tailwind CSS", "Supabase", "NASA POWER API"],
    icon: Sun,
    accent: "from-teal-500/20 to-emerald-500/5",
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
    icon: Database,
    accent: "from-teal-500/20 to-sky-500/5",
  },
];

interface IntroSlide {
  step: string;
  tag: { pt: string; en: string };
  title: { pt: string; en: string };
  highlight: { pt: string; en: string };
  body: { pt: string; en: string };
  floatingCards: {
    label: { pt: string; en: string };
    value: string;
    detail: { pt: string; en: string };
  }[];
}

const INTRO_SLIDES: IntroSlide[] = [
  {
    step: "01",
    tag: { pt: "Identidade & Visão", en: "Identity & Vision" },
    title: {
      pt: "Olá, eu sou Arthur Figueiredo da Costa.",
      en: "Hi, I am Arthur Figueiredo da Costa.",
    },
    highlight: {
      pt: "Onde a Engenharia Elétrica encontra a Engenharia de Software.",
      en: "Where Electrical Engineering meets Software Engineering.",
    },
    body: {
      pt: "Construo sistemas que unem rigor físico-matemático de energia e controle com arquiteturas web modernas, escaláveis e orientadas a dados.",
      en: "I build systems that bridge physical-mathematical power and control modeling with modern, scalable, data-driven web architectures.",
    },
    floatingCards: [
      {
        label: { pt: "Base & Atuação", en: "Location" },
        value: "Maringá — PR",
        detail: { pt: "Engenharia & Tech • Brasil", en: "Engineering & Tech • Brazil" },
      },
      {
        label: { pt: "Formação Dupla", en: "Dual Background" },
        value: "UEM + UniCV",
        detail: { pt: "Eng. Elétrica & Análise de Sistemas", en: "Electrical Eng. & Systems Analysis" },
      },
      {
        label: { pt: "Experiência", en: "Track Record" },
        value: "3+ Anos",
        detail: { pt: "Desenvolvimento Full-Stack em Produção", en: "Production Full-Stack Development" },
      },
    ],
  },
  {
    step: "02",
    tag: { pt: "Sistemas de Energia & Otimização", en: "Energy Systems & Optimization" },
    title: {
      pt: "Modelagem fotovoltaica híbrida, BESS e despacho ótimo.",
      en: "Hybrid PV modeling, BESS storage & optimal dispatch.",
    },
    highlight: {
      pt: "Da irradiância da NASA à física transitória de inversores.",
      en: "From NASA solar irradiance to inverter transient physics.",
    },
    body: {
      pt: "Na Elevo Energy e em meus motores de pesquisa, desenvolvo plataformas que dimensionam usinas híbridas, otimizam despacho via MILP e validam partidas indutivas em backup.",
      en: "At Elevo Energy and in my research engines, I develop platforms that size hybrid solar plants, optimize dispatch via MILP, and validate inductive motor starts in backup mode.",
    },
    floatingCards: [
      {
        label: { pt: "Dados Geoespaciais", en: "Geospatial Data" },
        value: "NASA POWER",
        detail: { pt: "Irradiância & temperatura em todo o Brasil", en: "Irradiance & temperature across Brazil" },
      },
      {
        label: { pt: "Pesquisa Operacional", en: "Operations Research" },
        value: "Python MILP",
        detail: { pt: "Arbitragem tarifária e Peak Shaving", en: "Tariff arbitrage & Peak Shaving" },
      },
      {
        label: { pt: "Controle Embarcado", en: "Embedded Control" },
        value: "ESP32 + PID",
        detail: { pt: "Malha fechada e análise de sinais", en: "Closed-loop & signal analysis" },
      },
    ],
  },
  {
    step: "03",
    tag: { pt: "Arquitetura Full-Stack & Dados", en: "Full-Stack & Data Architecture" },
    title: {
      pt: "ERPs financeiros, APIs robustas e interfaces de alta precisão.",
      en: "Financial ERPs, resilient APIs & high-precision interfaces.",
    },
    highlight: {
      pt: "Código limpo, conteinerizado e orientado a métricas reais de negócio.",
      en: "Clean, containerized code driven by real business metrics.",
    },
    body: {
      pt: "De motores de DRE Gerencial multi-filiais em PHP/Laravel e MySQL até conciliação fiscal automatizada e portais B2B em React + TypeScript.",
      en: "From multi-branch P&L engines in PHP/Laravel and MySQL to automated tax reconciliation and B2B portals in React + TypeScript.",
    },
    floatingCards: [
      {
        label: { pt: "Frontend & UI", en: "Frontend & UI" },
        value: "React + TS",
        detail: { pt: "Tailwind CSS, Vite & visualização técnica", en: "Tailwind CSS, Vite & technical charts" },
      },
      {
        label: { pt: "Backend & SQL", en: "Backend & SQL" },
        value: "Laravel & Node",
        detail: { pt: "MySQL, Supabase & Docker Compose", en: "MySQL, Supabase & Docker Compose" },
      },
      {
        label: { pt: "Próximo Passo", en: "Next Step" },
        value: "5 Projetos",
        detail: { pt: "Explore o repositório técnico completo", en: "Explore the full technical repository" },
      },
    ],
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
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });

  const [filter, setFilter] = useState<Category>("all");
  const [scrollProgress, setScrollProgress] = useState(0);

  function switchView(target: ViewMode) {
    setView(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
    const url = target === "repo" ? "/?view=repositorio" : "/";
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

  useEffect(() => {
    if (view !== "intro" || !autoPlay) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % INTRO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [view, autoPlay]);

  useEffect(() => {
    if (view !== "intro") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setAutoPlay(false);
        setSlideIdx((prev) => (prev + 1) % INTRO_SLIDES.length);
      } else if (e.key === "ArrowLeft") {
        setAutoPlay(false);
        setSlideIdx((prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view]);

  function handleParallax(e: React.MouseEvent<HTMLDivElement>) {
    const nx = (e.clientX / window.innerWidth - 0.5) * 18;
    const ny = (e.clientY / window.innerHeight - 0.5) * 18;
    setMouseTilt({ x: nx, y: ny });
  }

  const currentSlide = INTRO_SLIDES[slideIdx];
  const filteredProjects =
    filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div
      onMouseMove={view === "intro" ? handleParallax : undefined}
      className="min-h-screen bg-[#09121A] text-slate-100 relative overflow-x-hidden flex flex-col"
    >
      {/* Barra de progresso superior */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-cyan-300 transition-all duration-300"
          style={{
            width:
              view === "intro"
                ? `${((slideIdx + 1) / INTRO_SLIDES.length) * 100}%`
                : `${scrollProgress}%`,
          }}
        />
      </div>

      {/* Fundo tecnológico animado */}
      <div className="fixed inset-0 bg-tech-grid pointer-events-none" />
      <div
        className="fixed -top-40 -left-40 w-[540px] h-[540px] rounded-full bg-teal-500/12 blur-[130px] pointer-events-none transition-transform duration-500"
        style={{ transform: `translate(${mouseTilt.x * -1}px, ${mouseTilt.y * -1}px)` }}
      />
      <div
        className="fixed bottom-0 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-500/12 blur-[130px] pointer-events-none transition-transform duration-500"
        style={{ transform: `translate(${mouseTilt.x}px, ${mouseTilt.y}px)` }}
      />

      {/* Navbar unificada com seletor Link 1 (Intro) / Link 2 (Repositório) */}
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

          {/* Alternador direto entre Introdução (Link 1) e Repositório (Link 2) */}
          <div className="flex items-center p-1 rounded-xl bg-[#0F1C26] border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => switchView("intro")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                view === "intro"
                  ? "bg-teal-500 text-slate-950 font-bold shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === "pt" ? "Introdução" : "Intro"}</span>
            </button>
            <button
              type="button"
              onClick={() => switchView("repo")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition cursor-pointer ${
                view === "repo"
                  ? "bg-teal-500 text-slate-950 font-bold shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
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
              title="Switch language"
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

      {/* ===================================================================== */}
      {/* VIEW 1: INTRODUÇÃO DINÂMICA EM CARROSSEL FLUTUANTE (LINK 1 - "/")     */}
      {/* ===================================================================== */}
      {view === "intro" ? (
        <main className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 lg:py-14">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Coluna narrativa principal com animação de troca de etapa */}
            <div key={`${slideIdx}-${lang}`} className="lg:col-span-7 space-y-6 animate-stage">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-teal-500/15 border border-teal-400/30 text-teal-300 font-mono text-xs font-bold">
                  {currentSlide.step} / 0{INTRO_SLIDES.length}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-slate-300">
                  <Sparkles className="w-3.5 h-3.5 text-teal-400" />
                  {currentSlide.tag[lang]}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] text-white">
                {currentSlide.title[lang]}
              </h1>

              <p className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                {currentSlide.highlight[lang]}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {currentSlide.body[lang]}
              </p>

              {/* Controles do carrossel + Botão direto para o Repositório (Link 2) */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => switchView("repo")}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm px-5 py-3 transition shadow-[0_0_30px_-5px_rgba(20,184,166,0.55)] cursor-pointer"
                >
                  <span>
                    {lang === "pt"
                      ? "Acessar Repositório & Projetos"
                      : "Enter Repository & Projects"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0F1C26] border border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setSlideIdx((prev) => (prev - 1 + INTRO_SLIDES.length) % INTRO_SLIDES.length);
                    }}
                    className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                    aria-label="Slide anterior"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoPlay(!autoPlay)}
                    className="p-2 rounded-lg text-teal-400 hover:bg-slate-800 transition cursor-pointer"
                    title={autoPlay ? "Pausar carrossel" : "Retomar carrossel"}
                  >
                    {autoPlay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setSlideIdx((prev) => (prev + 1) % INTRO_SLIDES.length);
                    }}
                    className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                    aria-label="Próximo slide"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Indicadores de capítulo clicáveis */}
              <div className="flex items-center gap-2.5 pt-2">
                {INTRO_SLIDES.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => {
                      setAutoPlay(false);
                      setSlideIdx(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === slideIdx
                        ? "w-12 bg-teal-400"
                        : "w-3 bg-slate-700 hover:bg-slate-500"
                    }`}
                    aria-label={`Ir para etapa ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Coluna de Blocos Dinâmicos Flutuantes com paralaxe */}
            <div
              key={`cards-${slideIdx}`}
              className="lg:col-span-5 space-y-4 animate-stage"
              style={{
                transform: `translate3d(${mouseTilt.x * 0.45}px, ${mouseTilt.y * 0.45}px, 0)`,
              }}
            >
              {currentSlide.floatingCards.map((card, i) => (
                <div
                  key={i}
                  className={`${
                    i === 1
                      ? "lg:ml-6 animate-float-reverse"
                      : i === 2
                      ? "lg:mr-4 animate-float"
                      : "animate-float"
                  }`}
                >
                  <SpotlightCard className="p-5">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-teal-400 block">
                          {card.label[lang]}
                        </span>
                        <p className="mt-1 text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                          {card.value}
                        </p>
                        <span className="text-xs text-slate-400 mt-0.5 block">
                          {card.detail[lang]}
                        </span>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 flex items-center justify-center text-teal-300 font-mono text-xs font-bold shrink-0">
                        0{i + 1}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </div>
        </main>
      ) : (
        /* ===================================================================== */
        /* VIEW 2: PÁGINA COMPLETA DO REPOSITÓRIO & PROJETOS (LINK 2)            */
        /* ===================================================================== */
        <main className="flex-1">
          {/* Cabeçalho Executivo do Repositório */}
          <section className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 animate-stage">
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
                    <MapPin className="w-3.5 h-3.5 text-teal-400" /> Maringá — PR, Brasil
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-teal-400" /> React • TypeScript • PHP/Laravel • Python • SQL
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 animate-stage">
                <div className="animate-float rounded-2xl border border-slate-800 bg-[#0D1821]/95 p-6 shadow-2xl">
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

          {/* Vitrine Interativa de Projetos */}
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

          {/* Stack Híbrida */}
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

          {/* Trajetória Profissional e Acadêmica */}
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
                    <span className="text-[11px] font-mono text-teal-300">2025 — 2026 • Maringá, PR</span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {lang === "pt"
                        ? "Desenvolvimento de Software & TI — Elevo Energy"
                        : "Software Development & IT — Elevo Energy"}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                      {lang === "pt"
                        ? "Desenvolvimento da plataforma Elevo System (dimensionamento fotovoltaico híbrido e BESS com NASA POWER API), consultas analíticas em MySQL e suporte técnico ao ERP Accion SEVEN."
                        : "Developed Elevo System (hybrid PV & BESS sizing platform with NASA POWER API), analytical MySQL queries, and Accion SEVEN ERP technical support."}
                    </p>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full bg-slate-600 ring-4 ring-[#09121A]" />
                    <span className="text-[11px] font-mono text-slate-400">2023 — 2025 • 2 Anos</span>
                    <h3 className="text-base font-bold text-white mt-0.5">
                      {lang === "pt"
                        ? "Desenvolvedor Web Full-Stack — Sciencedex"
                        : "Full-Stack Web Developer — Sciencedex"}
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
                        ? "Bacharelado em Engenharia Elétrica — Universidade Estadual de Maringá"
                        : "B.Sc. in Electrical Engineering — State University of Maringá"}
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
      )}

      {/* Footer */}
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
              onClick={() => switchView(view === "intro" ? "repo" : "intro")}
              className="hover:text-teal-300 transition inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              {view === "intro"
                ? lang === "pt"
                  ? "Ver Repositório"
                  : "View Repository"
                : lang === "pt"
                ? "Voltar à Introdução"
                : "Back to Intro"}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
