import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  Sparkles,
  Sun,
  Terminal,
  Zap,
} from "lucide-react";
import { EnergyCanvas } from "./EnergyCanvas";

type Lang = "pt" | "en";

interface Props {
  lang: Lang;
  setLang: (l: Lang) => void;
  onEnterRepo: () => void;
}

const TOTAL_SCENES = 5;

export const CinematicIntro: React.FC<Props> = ({ lang, setLang, onEnterRepo }) => {
  const [scene, setScene] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const lockRef = useRef(false);
  const touchStartY = useRef<number | null>(null);

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(TOTAL_SCENES - 1, next));
    setScene(clamped);
  };

  const stepScene = (dir: 1 | -1) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setScene((prev) => Math.max(0, Math.min(TOTAL_SCENES - 1, prev + dir)));
    setTimeout(() => {
      lockRef.current = false;
    }, 650);
  };

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 22) return;
      stepScene(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown") {
        stepScene(1);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp") {
        stepScene(-1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (touchStartY.current === null) return;
      const diff = touchStartY.current - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 40) {
        stepScene(diff > 0 ? 1 : -1);
      }
      touchStartY.current = null;
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 24;
    const y = (e.clientY / window.innerHeight - 0.5) * 24;
    setTilt({ x, y });
  };

  const chapterNames =
    lang === "pt"
      ? ["01 • Manifesto", "02 • Energia & BESS", "03 • Engenharia de Software", "04 • Fragmentos Reais", "05 • Repositório"]
      : ["01 • Manifesto", "02 • Energy & BESS", "03 • Software Engineering", "04 • Live Fragments", "05 • Repository"];

  return (
    <div
      onMouseMove={handleMouseMove}
      className="fixed inset-0 w-screen h-screen overflow-hidden bg-[#060D13] text-slate-100 select-none"
    >
      {/* Canvas dinâmico de ondas e partículas */}
      <EnergyCanvas scene={scene} />

      {/* Luzes volumétricas de fundo que se movem conforme a cena */}
      <div
        className="fixed w-[640px] h-[640px] rounded-full bg-teal-500/12 blur-[150px] pointer-events-none transition-all duration-1000"
        style={{
          top: scene % 2 === 0 ? "-15%" : "35%",
          left: scene % 2 === 0 ? "-10%" : "55%",
          transform: `translate3d(${-tilt.x}px, ${-tilt.y}px, 0)`,
        }}
      />
      <div
        className="fixed w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none transition-all duration-1000"
        style={{
          bottom: "-15%",
          right: scene % 2 === 0 ? "-5%" : "45%",
          transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
        }}
      />

      {/* HUD Superior Minimalista */}
      <header className="fixed top-0 left-0 right-0 z-30 px-6 sm:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-400/15 border border-teal-400/40 flex items-center justify-center text-teal-300 font-mono font-bold text-xs">
            AC
          </div>
          <span className="text-xs font-mono tracking-widest uppercase text-slate-300 hidden sm:inline">
            Arthur Costa // Story Reel
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === "pt" ? "en" : "pt")}
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-950/60 backdrop-blur-md hover:border-teal-400/50 px-3 py-1.5 text-xs font-mono text-slate-200 transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-teal-400" />
            {lang === "pt" ? "EN" : "PT"}
          </button>

          <button
            type="button"
            onClick={onEnterRepo}
            className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-teal-500/10 hover:bg-teal-500 hover:text-slate-950 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-teal-200 transition cursor-pointer"
          >
            <span>{lang === "pt" ? "Pular para Repositório" : "Skip to Repository"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Indicador Lateral de Cenas (estilo capítulos de filme) */}
      <aside className="fixed right-5 sm:right-8 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-3.5">
        {chapterNames.map((label, idx) => (
          <button
            key={label}
            type="button"
            onClick={() => goTo(idx)}
            className="group flex items-center gap-3 cursor-pointer"
          >
            <span
              className={`text-[11px] font-mono transition-all duration-300 ${
                scene === idx
                  ? "text-teal-300 opacity-100 translate-x-0"
                  : "text-slate-500 opacity-0 group-hover:opacity-100 translate-x-2"
              }`}
            >
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                scene === idx
                  ? "w-8 h-2 bg-teal-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]"
                  : "w-2 h-2 bg-slate-700 group-hover:bg-slate-400"
              }`}
            />
          </button>
        ))}
      </aside>

      {/* =================================================================== */}
      {/* PALCO CENTRAL DE CENAS (100% VIEWPORT)                              */}
      {/* =================================================================== */}
      <main className="relative z-20 w-full h-full flex items-center justify-center px-6 sm:px-12">
        {/* CENA 0: ABERTURA MONUMENTAL */}
        {scene === 0 && (
          <div key={`s0-${lang}`} className="max-w-5xl w-full space-y-7">
            <div className="cinema-enter inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-teal-300">
              <Sparkles className="w-4 h-4" />
              <span>
                {lang === "pt"
                  ? "Cena 01 — Engenharia Elétrica & Software"
                  : "Scene 01 — Electrical Engineering & Software"}
              </span>
            </div>

            <h1 className="cinema-enter-delay-1 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.04] text-white">
              Arthur Figueiredo
              <span className="block bg-gradient-to-r from-teal-300 via-emerald-300 to-cyan-200 bg-clip-text text-transparent">
                da Costa.
              </span>
            </h1>

            <p className="cinema-enter-delay-2 text-lg sm:text-2xl text-slate-300 font-light max-w-3xl leading-relaxed">
              {lang === "pt"
                ? "Projeto sistemas onde a física de potência, a otimização matemática e a engenharia de software full-stack operam como uma única arquitetura."
                : "I architect systems where power physics, mathematical optimization, and full-stack software engineering operate as a single unified engine."}
            </p>

            <div className="cinema-enter-delay-3 pt-4 flex flex-wrap items-center gap-6 text-xs font-mono text-slate-400">
              <span className="px-3 py-1.5 rounded-full border border-slate-800 bg-slate-900/60">
                UEM • Engenharia Elétrica
              </span>
              <span className="px-3 py-1.5 rounded-full border border-slate-800 bg-slate-900/60">
                UniCV • Análise e Desenv. de Sistemas
              </span>
              <span className="px-3 py-1.5 rounded-full border border-slate-800 bg-slate-900/60">
                Maringá — PR
              </span>
            </div>
          </div>
        )}

        {/* CENA 1: DOMÍNIO ENERGIA, BESS & CONTROLE */}
        {scene === 1 && (
          <div
            key={`s1-${lang}`}
            className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div className="lg:col-span-6 space-y-6">
              <span className="cinema-enter text-xs font-mono uppercase tracking-[0.2em] text-emerald-300 block">
                {lang === "pt" ? "Cena 02 — Sistemas de Potência & BESS" : "Scene 02 — Power Systems & BESS"}
              </span>
              <h2 className="cinema-enter-delay-1 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {lang === "pt"
                  ? "Da irradiância orbital ao despacho ótimo de baterias."
                  : "From orbital irradiance to optimal battery dispatch."}
              </h2>
              <p className="cinema-enter-delay-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {lang === "pt"
                  ? "Desenvolvo plataformas de dimensionamento solar híbrido integradas à NASA POWER API, motores de programação linear inteira mista (MILP) para corte de demanda na ponta e validação transitória de inversores em modo EPS."
                  : "I build hybrid solar sizing platforms integrated with NASA POWER API, Mixed-Integer Linear Programming (MILP) engines for peak shaving, and inverter transient validation in EPS backup mode."}
              </p>
            </div>

            {/* Fragmento visual flutuante: Telemetria & Otimização MILP */}
            <div
              className="lg:col-span-6 cinema-enter-delay-2"
              style={{
                transform: `perspective(1000px) rotateY(${tilt.x * -0.25}deg) rotateX(${tilt.y * 0.25}deg)`,
              }}
            >
              <div className="relative rounded-2xl border border-teal-500/30 bg-[#0A1721]/85 backdrop-blur-xl p-6 shadow-[0_25px_70px_-15px_rgba(20,184,166,0.3)]">
                <div className="flex items-center justify-between text-xs font-mono text-teal-300 pb-4 border-b border-slate-800">
                  <span className="flex items-center gap-2">
                    <BatteryCharging className="w-4 h-4" /> EMS_DISPATCH_SOLVER.PY
                  </span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300">MILP OPTIMAL</span>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] font-mono text-slate-400 block">NASA POWER</span>
                      <strong className="text-sm sm:text-base text-teal-300">5.42 kWh/m²</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] font-mono text-slate-400 block">PEAK SHAVING</span>
                      <strong className="text-sm sm:text-base text-emerald-300">-38.4% kW</strong>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                      <span className="text-[10px] font-mono text-slate-400 block">EPS INRUSH</span>
                      <strong className="text-sm sm:text-base text-cyan-300">ΔV &lt; 6.2%</strong>
                    </div>
                  </div>

                  {/* Barras animadas simulando despacho horário BESS */}
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-2">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400">
                      <span>Curva de Despacho BESS (24h)</span>
                      <span className="text-teal-300">SoC 20% → 95%</span>
                    </div>
                    <div className="h-20 flex items-end gap-1.5 pt-2">
                      {[28, 25, 22, 20, 24, 38, 56, 74, 88, 95, 92, 85, 78, 70, 62, 45, 32, 26].map(
                        (h, idx) => (
                          <div
                            key={idx}
                            className="flex-1 rounded-t bg-gradient-to-t from-teal-600/50 to-emerald-300 transition-all duration-700"
                            style={{ height: `${h}%` }}
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CENA 2: ENGENHARIA DE SOFTWARE & ERPs */}
        {scene === 2 && (
          <div
            key={`s2-${lang}`}
            className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Fragmento visual flutuante em camadas */}
            <div
              className="lg:col-span-6 order-2 lg:order-1 cinema-enter-delay-2"
              style={{
                transform: `perspective(1000px) rotateY(${tilt.x * -0.25}deg) rotateX(${tilt.y * 0.25}deg)`,
              }}
            >
              <div className="space-y-4">
                <div className="rounded-2xl border border-cyan-500/30 bg-[#0A1721]/90 backdrop-blur-xl p-5 shadow-2xl">
                  <div className="flex items-center justify-between text-xs font-mono text-cyan-300 pb-3 border-b border-slate-800">
                    <span className="flex items-center gap-2">
                      <Code2 className="w-4 h-4" /> DRE_CONSOLIDATION_ENGINE.PHP
                    </span>
                    <span>Laravel 13 • MySQL 8</span>
                  </div>
                  <pre className="mt-3 text-[11px] sm:text-xs font-mono text-slate-300 leading-relaxed overflow-x-auto">
{`$ebitda = $netRevenue - $directCosts - $opex;
if ($budgetRatio >= 0.85) {
    AlertEngine::dispatch(COST_CENTER_THRESHOLD, [
        branch => $branch->code,
        utilization => round($budgetRatio * 100, 1) . %
    ]);
}`}
                  </pre>
                </div>

                <div className="sm:ml-8 rounded-2xl border border-slate-700/80 bg-[#0D1E2B]/90 backdrop-blur-xl p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-teal-400" />
                    <div>
                      <span className="text-xs font-bold text-white block">
                        React • TypeScript • PHP/Laravel • Python • SQL
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        3+ anos construindo produtos web & automação financeira
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <span className="cinema-enter text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 block">
                {lang === "pt" ? "Cena 03 — Arquitetura Full-Stack & Dados" : "Scene 03 — Full-Stack & Data Architecture"}
              </span>
              <h2 className="cinema-enter-delay-1 text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {lang === "pt"
                  ? "Software corporativo, ERPs e inteligência financeira."
                  : "Enterprise software, ERPs & financial intelligence."}
              </h2>
              <p className="cinema-enter-delay-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                {lang === "pt"
                  ? "Experiência real em desenvolvimento full-stack (Elevo Energy e Sciencedex), estruturando bancos relacionais, APIs REST conteinerizadas, motores de DRE Gerencial multi-filiais e interfaces reativas de alta precisão."
                  : "Hands-on full-stack experience (Elevo Energy and Sciencedex), architecting relational databases, containerized REST APIs, multi-branch P&L engines, and high-precision reactive UIs."}
              </p>
            </div>
          </div>
        )}

        {/* CENA 3: FRAGMENTOS DOS PROJETOS (SHOWREEL VISUAL) */}
        {scene === 3 && (
          <div key={`s3-${lang}`} className="max-w-6xl w-full space-y-8">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="cinema-enter text-xs font-mono uppercase tracking-[0.22em] text-teal-300 block">
                {lang === "pt" ? "Cena 04 — Fragmentos em Produção" : "Scene 04 — Production Fragments"}
              </span>
              <h2 className="cinema-enter-delay-1 text-3xl sm:text-5xl font-extrabold text-white">
                {lang === "pt" ? "Ecossistema de Sistemas Criados" : "Ecosystem of Engineered Systems"}
              </h2>
            </div>

            <div
              className="cinema-enter-delay-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              style={{
                transform: `translate3d(${tilt.x * 0.25}px, ${tilt.y * 0.25}px, 0)`,
              }}
            >
              {[
                {
                  icon: Sun,
                  tag: "NASA POWER + Supabase",
                  title: "Elevo System",
                  desc:
                    lang === "pt"
                      ? "Dimensionamento híbrido PV + BESS com dados climáticos de todo o Brasil."
                      : "Hybrid PV + BESS sizing powered by nationwide climate datasets.",
                },
                {
                  icon: BatteryCharging,
                  tag: "Python MILP + React",
                  title: "Hybrid BESS EMS",
                  desc:
                    lang === "pt"
                      ? "Otimização horária de despacho energético e simulação transitória EPS."
                      : "Hourly energy dispatch optimization and EPS transient simulation.",
                },
                {
                  icon: Layers,
                  tag: "Laravel 13 + MySQL",
                  title: "MultiBranch ERP",
                  desc:
                    lang === "pt"
                      ? "DRE Gerencial consolidada por filial e motor de alertas orçamentários."
                      : "Consolidated multi-branch P&L and preventive budget alert engine.",
                },
                {
                  icon: Zap,
                  tag: "Live on Vercel",
                  title: "GridTech B2B",
                  desc:
                    lang === "pt"
                      ? "Vitrine institucional de engenharia com simulador dinâmico de payback."
                      : "Commercial engineering portal with dynamic ROI & payback estimator.",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-800 bg-[#0A1620]/85 backdrop-blur-md p-5 hover:border-teal-400/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="p-2 rounded-lg bg-teal-500/15 text-teal-300">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">{item.tag}</span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-2 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800/80 text-[11px] font-mono text-teal-300">
                      0{idx + 1} // VERIFIED BUILD
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* CENA 4: ATO FINAL — PORTAL PARA O REPOSITÓRIO COMPLETO */}
        {scene === 4 && (
          <div key={`s4-${lang}`} className="max-w-4xl w-full text-center space-y-8">
            <div className="cinema-enter inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-teal-500/15 border border-teal-400/35 text-teal-300 text-xs font-mono uppercase tracking-widest">
              <Cpu className="w-4 h-4" />
              <span>{lang === "pt" ? "Cena Final — Acesso Completo" : "Final Scene — Full Access"}</span>
            </div>

            <h2 className="cinema-enter-delay-1 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
              {lang === "pt"
                ? "Pronto para explorar cada arquitetura em detalhe?"
                : "Ready to explore every architecture in detail?"}
            </h2>

            <p className="cinema-enter-delay-2 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {lang === "pt"
                ? "Acesse agora o repositório técnico completo com código-fonte, demos ao vivo, stack detalhada e linha do tempo profissional."
                : "Enter the complete technical repository with source code, live demos, full tech stack, and career timeline."}
            </p>

            <div className="cinema-enter-delay-3 pt-2 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onEnterRepo}
                className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-extrabold text-base px-8 py-4 transition transform hover:scale-105 shadow-[0_0_45px_-5px_rgba(45,212,191,0.65)] cursor-pointer"
              >
                <span>
                  {lang === "pt"
                    ? "Abrir Repositório Completo"
                    : "Enter Full Repository"}
                </span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="https://github.com/4st4C"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 bg-slate-900/80 hover:border-teal-400/50 text-slate-200 font-semibold text-sm px-6 py-4 transition"
              >
                <FolderGit2 className="w-4 h-4 text-teal-400" />
                <span>GitHub (@4st4C)</span>
                <ExternalLink className="w-4 h-4 text-slate-400" />
              </a>
            </div>
          </div>
        )}
      </main>

      {/* HUD Inferior: Navegação de Cenas + Dica de Scroll */}
      <footer className="fixed bottom-0 left-0 right-0 z-30 px-6 sm:px-10 py-5 flex items-center justify-between text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <span className="text-teal-300 font-bold">0{scene + 1}</span>
          <span>/</span>
          <span>0{TOTAL_SCENES}</span>
          <span className="hidden sm:inline text-slate-500 ml-2">
            {scene < TOTAL_SCENES - 1
              ? lang === "pt"
                ? "• Role o scroll ou use as setas para avançar"
                : "• Scroll or use arrow keys to advance"
              : lang === "pt"
              ? "• Fim da apresentação"
              : "• End of reel"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={scene === 0}
            onClick={() => goTo(scene - 1)}
            className="p-2 rounded-full border border-slate-800 bg-slate-950/70 text-slate-300 hover:border-teal-400/50 disabled:opacity-30 transition cursor-pointer"
            aria-label="Cena anterior"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {scene < TOTAL_SCENES - 1 ? (
            <button
              type="button"
              onClick={() => goTo(scene + 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-700 bg-slate-900/80 hover:border-teal-400/60 text-slate-200 transition cursor-pointer"
            >
              <span>{lang === "pt" ? "Próxima Cena" : "Next Scene"}</span>
              <ArrowDown className="w-3.5 h-3.5 text-teal-400" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onEnterRepo}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-teal-500 text-slate-950 font-bold transition cursor-pointer"
            >
              <span>{lang === "pt" ? "Repositório" : "Repository"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};
