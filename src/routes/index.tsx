import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lumière — Estética Avançada & Beleza de Elite" },
      {
        name: "description",
        content:
          "Clínica premium de estética avançada. Preenchimento, botox, harmonização facial e skincare de luxo com resultados naturais e transformadores.",
      },
      { property: "og:title", content: "Lumière — Estética Avançada & Beleza de Elite" },
      {
        property: "og:description",
        content:
          "Procedimentos de elite com técnica certificada. Beleza que não pede licença ao tempo.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: LandingPageEstetica,
});

const WHATSAPP_NUMBER = "5511999999999";
const wppLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

const MARQUEE_TEXT = [
  "✦ ALTA PERFORMANCE",
  "✦ EXCLUSIVIDADE ABSOLUTA",
  "✦ RESULTADOS IMEDIATOS",
  "✦ BELEZA SEM LIMITE",
  "✦ TRANSFORMAÇÃO REAL",
  "✦ LUXO ACESSÍVEL",
  "✦ VOCÊ MERECE MAIS",
  "✦ PROCEDIMENTOS DE ELITE",
];

const procedures = [
  {
    id: 1,
    name: "Preenchimento\nLabial",
    tag: "VIRAL 24H",
    description:
      "Lábios naturalmente irresistíveis com ácido hialurônico premium. Volume, definição e simetria absoluta.",
    price: "A partir de R$ 850",
    icon: "💋",
    accent: "from-pink-500 via-rose-500 to-fuchsia-500",
    border: "border-pink-500/30",
    halo: "bg-pink-500/30",
  },
  {
    id: 2,
    name: "Toxina\nBotulínica",
    tag: "MAIS PEDIDO",
    description:
      "Suavize linhas de expressão e conquiste um olhar jovem e descansado em menos de 30 minutos.",
    price: "A partir de R$ 1.200",
    icon: "✨",
    accent: "from-violet-500 via-purple-500 to-fuchsia-600",
    border: "border-violet-500/30",
    halo: "bg-violet-500/30",
  },
  {
    id: 3,
    name: "Harmonização\nFacial",
    tag: "COMPLETO",
    description:
      "Protocolo de reequilíbrio facial. Proporção, simetria e uma versão mais você — só melhor.",
    price: "A partir de R$ 2.800",
    icon: "👑",
    accent: "from-amber-300 via-orange-400 to-rose-500",
    border: "border-amber-400/30",
    halo: "bg-amber-400/30",
  },
  {
    id: 4,
    name: "Skincare\nPremium",
    tag: "NOVO",
    description:
      "Peeling, microagulhamento e revitalização de alta tecnologia. Pele radiante em uma sessão.",
    price: "A partir de R$ 650",
    icon: "🌟",
    accent: "from-cyan-300 via-teal-400 to-emerald-500",
    border: "border-cyan-400/30",
    halo: "bg-cyan-400/30",
  },
];

const stats = [
  { number: "2.400+", label: "Clientes" },
  { number: "98%", label: "Satisfação" },
  { number: "5★", label: "Avaliação" },
  { number: "8 anos", label: "Excelência" },
];

function GlobalStyles() {
  return (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Syne:wght@500;700;800&family=DM+Sans:wght@300;400;500&display=swap');

      :root { color-scheme: dark; }

      @keyframes marquee {
        from { transform: translateX(0); }
        to { transform: translateX(-33.333%); }
      }
      @keyframes marqueeRev {
        from { transform: translateX(-33.333%); }
        to { transform: translateX(0); }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      @keyframes glowPulse {
        0%, 100% { box-shadow: 0 0 25px 4px rgba(236,72,153,0.45), 0 0 70px 12px rgba(236,72,153,0.18), inset 0 0 0 1px rgba(255,255,255,0.12); }
        50%      { box-shadow: 0 0 45px 10px rgba(236,72,153,0.75), 0 0 100px 24px rgba(168,85,247,0.28), inset 0 0 0 1px rgba(255,255,255,0.2); }
      }
      @keyframes glowGreen {
        0%, 100% { box-shadow: 0 0 22px rgba(34,197,94,0.55), 0 0 60px rgba(34,197,94,0.22); }
        50%      { box-shadow: 0 0 38px rgba(34,197,94,0.85), 0 0 90px rgba(34,197,94,0.35); }
      }
      @keyframes softPulse {
        0%, 100% { transform: scale(1); }
        50%      { transform: scale(1.06); }
      }
      @keyframes shimmer {
        0%   { background-position: -200% center; }
        100% { background-position: 200% center; }
      }
      @keyframes gradientMove {
        0%   { background-position: 0% 50%; }
        50%  { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes orbDrift {
        0%, 100% { transform: translate(0,0) scale(1); }
        50%      { transform: translate(20px,-30px) scale(1.08); }
      }
      @keyframes spinSlow {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }

      .font-display { font-family: 'Playfair Display', serif; }
      .font-hero    { font-family: 'Syne', sans-serif; }
      .font-body    { font-family: 'DM Sans', sans-serif; }

      .shimmer-text {
        background: linear-gradient(90deg, #fbcfe8, #ec4899, #fde68a, #a78bfa, #ec4899, #fbcfe8);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
        animation: shimmer 4s linear infinite;
      }

      .gold-text {
        background: linear-gradient(90deg, #f5d27a, #fff3b0, #c9a14a, #fff3b0, #f5d27a);
        background-size: 200% auto;
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        color: transparent;
        animation: shimmer 6s linear infinite;
      }

      .cta-glow { animation: glowPulse 2.6s ease-in-out infinite; }
      .cta-glow { animation: glowPulse 2.6s ease-in-out infinite; }
      .wpp-glow { animation: glowGreen 2s ease-in-out infinite; }
      .soft-pulse { animation: softPulse 3s ease-in-out infinite; }
      .float-anim { animation: float 5s ease-in-out infinite; }
      .float-anim { animation: float 5s ease-in-out infinite; }
      .spin-slow { animation: spinSlow 26s linear infinite; }
      .orb-drift { animation: orbDrift 14s ease-in-out infinite; }

      .gradient-anim {
        background-size: 200% 200%;
        animation: gradientMove 6s ease infinite;
      }

      .marquee-track {
        display: flex;
        gap: 3rem;
        width: max-content;
        animation: marquee 32s linear infinite;
      }
      .marquee-track-rev {
        display: flex;
        gap: 3rem;
        width: max-content;
        animation: marqueeRev 36s linear infinite;
      }
      .marquee-mask {
        -webkit-mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
                mask-image: linear-gradient(to right, transparent, #000 12%, #000 88%, transparent);
      }

      .mesh-bg {
        background:
          radial-gradient(ellipse 60% 50% at 18% 18%, rgba(236,72,153,0.18) 0%, transparent 60%),
          radial-gradient(ellipse 55% 45% at 82% 78%, rgba(139,92,246,0.16) 0%, transparent 60%),
          radial-gradient(ellipse 45% 35% at 50% 50%, rgba(251,191,36,0.06) 0%, transparent 70%),
          #050308;
      }

      .noise-overlay::before {
        content: '';
        position: absolute;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
        pointer-events: none;
        z-index: 0;
        mix-blend-mode: overlay;
        opacity: 0.6;
      }

      .card-hover {
        transition: transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s ease, border-color .45s ease;
      }
      .card-hover:hover {
        transform: translateY(-10px) scale(1.03);
        box-shadow: 0 30px 60px -20px rgba(236,72,153,0.35), 0 0 40px -10px rgba(168,85,247,0.3);
      }
      .card-hover:active {
        transform: translateY(-4px) scale(0.98);
      }

      .touch-scale {
        transition: transform .3s cubic-bezier(.2,.8,.2,1);
      }
      .touch-scale:hover, .touch-scale:active {
        transform: scale(1.03);
      }
      .touch-scale:active {
        transform: scale(0.97);
      }

      .reveal {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity .9s cubic-bezier(.2,.7,.2,1), transform .9s cubic-bezier(.2,.7,.2,1);
        will-change: opacity, transform;
      }
      .reveal.is-visible {
        opacity: 1;
        transform: translateY(0);
      }

      .conic-ring {
        background: conic-gradient(from 0deg, #ec4899, #a78bfa, #fbbf24, #ec4899);
        filter: blur(2px);
      }

      .glass {
        background: linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02));
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }

      .hairline {
        background-image: linear-gradient(90deg, transparent, rgba(236,72,153,0.6), transparent);
      }
    `}</style>
  );
}

function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-5 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? "glass border border-white/10 rounded-full mx-3 sm:mx-auto shadow-[0_10px_40px_-15px_rgba(236,72,153,0.4)] backdrop-blur-xl bg-[#050308]/70 py-2.5 px-5"
            : "bg-[#050308]/30 backdrop-blur-md py-3 px-5 rounded-full mx-3 sm:mx-auto border border-white/5"
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 conic-ring rounded-full spin-slow opacity-80" />
            <div className="absolute inset-[3px] rounded-full bg-[#050308] flex items-center justify-center">
              <span className="text-pink-300 text-sm font-hero font-bold">L</span>
            </div>
          </div>
          <span className="font-display text-white text-lg tracking-wide">
            Lumière
          </span>
        </div>
        <a
          href={wppLink("Olá! Quero agendar minha avaliação na Lumière.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2 text-xs font-hero font-bold uppercase tracking-widest text-white px-5 py-2.5 rounded-full bg-gradient-to-r from-pink-500 to-fuchsia-600 hover:from-pink-400 hover:to-fuchsia-500 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-pink-500/25"
        >
          Agendar ✦
        </a>
        <a
          href={wppLink("Olá! Quero agendar minha avaliação na Lumière.")}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:hidden text-[0.65rem] font-hero font-bold uppercase tracking-widest text-pink-300 bg-white/5 border border-pink-500/20 rounded-full px-3 py-1.5 backdrop-blur-sm active:scale-95 transition-transform"
        >
          Agendar →
        </a>
      </div>
    </header>
  );
  );
}

function MarqueeBand({ reverse = false }: { reverse?: boolean }) {
  const items = [...MARQUEE_TEXT, ...MARQUEE_TEXT, ...MARQUEE_TEXT];
  return (
    <div className="relative overflow-hidden py-5 bg-gradient-to-r from-pink-600/10 via-fuchsia-500/5 to-violet-600/10 border-y border-white/5">
      <div className="marquee-mask">
        <div className={reverse ? "marquee-track-rev" : "marquee-track"}>
          {items.map((t, i) => (
            <span
              key={i}
              className="font-hero text-sm font-bold tracking-[0.25em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-fuchsia-200 to-amber-200"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center px-5 pt-28 pb-16 overflow-hidden noise-overlay mesh-bg">
      {/* Orbs */}
      <div className="absolute top-1/4 -left-10 w-80 h-80 rounded-full blur-3xl opacity-30 bg-pink-500 orb-drift pointer-events-none" />
      <div className="absolute bottom-1/4 -right-10 w-80 h-80 rounded-full blur-3xl opacity-25 bg-violet-500 orb-drift pointer-events-none" style={{ animationDelay: "3s" }} />
      <div className="absolute top-10 right-1/3 w-44 h-44 rounded-full blur-2xl opacity-15 bg-amber-400 orb-drift pointer-events-none" style={{ animationDelay: "6s" }} />

      {/* Conic ring decoration */}
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] h-[520px] opacity-[0.07] pointer-events-none">
        <div className="w-full h-full conic-ring rounded-full spin-slow" />
      </div>

      <Reveal>
        <div className="mb-8 px-4 py-2 rounded-full border border-pink-500/30 glass float-anim">
          <span className="text-[0.7rem] tracking-[0.28em] text-pink-200 uppercase font-semibold font-hero">
            ✦ Clínica Premium · Estética Avançada
          </span>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="text-center z-10">
          <h1
            className="font-display text-[3.4rem] sm:text-[5.5rem] md:text-[7rem] leading-[0.88] tracking-tight text-white"
            style={{ fontWeight: 900 }}
          >
            Beleza que
          </h1>
          <h1
            className="font-display italic text-[3.4rem] sm:text-[5.5rem] md:text-[7rem] leading-[0.88] tracking-tight shimmer-text"
            style={{ fontWeight: 900 }}
          >
            não pede licença
          </h1>
          <h1
            className="font-display text-[3.4rem] sm:text-[5.5rem] md:text-[7rem] leading-[0.88] tracking-tight text-white/90"
            style={{ fontWeight: 900 }}
          >
            ao <span className="gold-text italic">tempo.</span>
          </h1>
        </div>
      </Reveal>

      <Reveal delay={260}>
        <p className="font-body text-center text-base sm:text-lg text-white/55 max-w-md mt-8 leading-relaxed">
          Procedimentos de elite que transformam. Resultados que fazem você se
          apaixonar pelo espelho — de novo, e de novo.
        </p>
      </Reveal>

      <Reveal delay={400}>
        <div className="mt-10 flex flex-col items-center">
          <a
            href={wppLink("Quero agendar minha avaliação gratuita!")}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow relative rounded-full px-9 py-5 text-white font-hero font-bold text-base tracking-[0.2em] overflow-hidden group gradient-anim"
            style={{
              background:
                "linear-gradient(135deg, #ec4899 0%, #d946ef 35%, #a855f7 70%, #ec4899 100%)",
              backgroundSize: "200% 200%",
            }}
          <a
            href={wppLink("Quero agendar minha avaliação gratuita!")}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow relative rounded-full px-7 sm:px-9 py-5 text-white font-hero font-bold text-sm sm:text-base tracking-[0.18em] overflow-hidden group gradient-anim"
            style={{
              background:
                "linear-gradient(135deg, #ec4899 0%, #d946ef 35%, #a855f7 70%, #ec4899 100%)",
              backgroundSize: "200% 200%",
            }}
          >
            <span className="relative z-10 flex items-center gap-3">
              RESERVAR HORÁRIO EXCLUSIVO
              <span className="text-lg transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-white/30 to-transparent" />
          </a>
          <p className="text-center text-[0.7rem] text-white/40 mt-4 font-body tracking-wider">
            Sem compromisso · 100% gratuito · Resposta em minutos
          </p>
        </div>
      </Reveal>

      <Reveal delay={560} className="w-full">
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-xl mx-auto">
          {stats.map((s, i) => (
            <div
              key={i}
              className="glass border border-white/10 rounded-2xl p-4 text-center card-hover"
            >
              <div className="text-2xl font-bold shimmer-text font-hero">
                {s.number}
              </div>
              <div className="text-[0.65rem] text-white/45 mt-1 tracking-[0.2em] uppercase font-body">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-white/60 text-[0.65rem] font-body tracking-[0.3em] uppercase">
          Explore
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-pink-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
}

function ProceduresSection() {
  return (
    <section className="px-4 py-20 mesh-bg relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink-950/10 to-transparent pointer-events-none" />

      <Reveal>
        <div className="text-center mb-14 relative z-10">
          <span className="text-[0.7rem] tracking-[0.3em] uppercase text-pink-300/80 font-semibold font-hero block mb-3">
            Procedimentos em Destaque
          </span>
          <h2
            className="font-display text-4xl sm:text-6xl text-white leading-[0.95]"
            style={{ fontWeight: 800 }}
          >
            Escolha o seu
            <br />
            <span className="italic shimmer-text">ritual.</span>
          </h2>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto relative z-10">
        {procedures.map((p, i) => (
          <Reveal key={p.id} delay={i * 120}>
            <div
              className={`card-hover relative rounded-3xl border ${p.border} glass overflow-hidden group h-full`}
            >
              <div
                className={`absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${p.accent}`}
                style={{ filter: "blur(24px)", opacity: 0 }}
              />
              <div className={`absolute -top-16 -right-16 w-44 h-44 rounded-full ${p.halo} blur-3xl opacity-40 group-hover:opacity-70 transition-opacity duration-500`} />

              <div className={`h-[2px] w-full bg-gradient-to-r ${p.accent}`} />

              <div className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`px-3 py-1 rounded-full bg-gradient-to-r ${p.accent} text-white font-hero font-bold uppercase text-[0.6rem] tracking-[0.18em] shadow-lg`}
                  >
                    {p.tag}
                  </span>
                  <span
                    className="text-3xl float-anim"
                    style={{ animationDelay: `${i * 0.6}s` }}
                  >
                    {p.icon}
                  </span>
                </div>

                <h3
                  className="font-display text-3xl text-white leading-[1.02] mb-4"
                  style={{ fontWeight: 700, whiteSpace: "pre-line" }}
                >
                  {p.name}
                </h3>

                <p className="font-body text-sm text-white/55 leading-relaxed mb-6">
                  {p.description}
                </p>

                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-sm font-bold bg-gradient-to-r ${p.accent} bg-clip-text text-transparent font-hero tracking-wide`}
                  >
                    {p.price}
                  </span>
                  <span className="text-[0.65rem] text-white/30 uppercase tracking-widest font-body">
                    única sessão
                  </span>
                </div>

                <a
                  href={wppLink(
                    `Olá! Quero saber mais sobre ${p.name.replace("\n", " ")}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block w-full py-3.5 rounded-2xl font-hero font-bold text-sm text-white tracking-[0.2em] overflow-hidden group/btn text-center"
                >
                  <span
                    className={`absolute inset-0 bg-gradient-to-r ${p.accent} gradient-anim`}
                    style={{ backgroundSize: "200% 200%" }}
                  />
                  <span className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 bg-white/15" />
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    AGENDAR <span>✦</span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TrustSection() {
  const items = [
    {
      icon: "🧬",
      title: "Protocolos Certificados",
      desc: "Técnicas validadas pela ANVISA com insumos premium importados de origem rastreada.",
    },
    {
      icon: "🎓",
      title: "Especialista Referência",
      desc: "Mais de 8 anos de especialização contínua em estética avançada e injetáveis.",
    },
    {
      icon: "📍",
      title: "Espaço Exclusivo",
      desc: "Consultório discreto, acolhedor e equipado com tecnologia de última geração.",
    },
  ];
  return (
    <section className="px-4 py-20 relative overflow-hidden bg-[#050308]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 hairline" />
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-[0.7rem] tracking-[0.3em] uppercase text-pink-300/80 font-semibold font-hero block mb-3">
            Diferenciais
          </span>
          <h2
            className="font-display text-4xl sm:text-5xl text-white"
            style={{ fontWeight: 800 }}
          >
            Por que somos{" "}
            <span className="italic shimmer-text">diferentes?</span>
          </h2>
        </div>
      </Reveal>

      <div className="flex flex-col gap-4 max-w-lg mx-auto">
        {items.map((item, i) => (
          <Reveal key={i} delay={i * 120}>
            <div className="card-hover flex items-start gap-4 glass border border-white/10 rounded-2xl p-5">
              <div
                className="text-3xl flex-shrink-0 float-anim"
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                {item.icon}
              </div>
              <div>
                <h4 className="font-hero text-white font-bold text-base mb-1 tracking-wide">
                  {item.title}
                </h4>
                <p className="font-body text-white/50 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Juliana M.",
      proc: "Preenchimento Labial",
      text: "Resultado natural e exatamente o que eu queria. Fui com medo e saí completamente apaixonada.",
    },
    {
      name: "Carla R.",
      proc: "Harmonização Facial",
      text: "Parece que o relógio voltou 10 anos. Profissionalismo impecável do início ao fim.",
    },
    {
      name: "Fernanda S.",
      proc: "Toxina Botulínica",
      text: "Discreta, eficiente e com um olhar clínico incrível. Já indiquei pra todas as amigas.",
    },
  ];
  return (
    <section className="px-4 py-20 mesh-bg relative">
      <Reveal>
        <div className="text-center mb-12">
          <span className="text-[0.7rem] tracking-[0.3em] uppercase text-pink-300/80 font-semibold font-hero block mb-3">
            Resultados Reais
          </span>
          <h2
            className="font-display text-4xl sm:text-5xl text-white"
            style={{ fontWeight: 800 }}
          >
            O que dizem{" "}
            <span className="italic shimmer-text">sobre nós.</span>
          </h2>
        </div>
      </Reveal>

      <div className="flex flex-col gap-4 max-w-lg mx-auto">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 120}>
            <div className="card-hover glass border border-pink-500/20 rounded-3xl p-6">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, j) => (
                  <span key={j} className="text-amber-400 text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="font-body text-white/75 text-[0.95rem] leading-relaxed mb-5 italic">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-violet-500 flex items-center justify-center text-white font-hero font-bold text-sm shadow-lg shadow-pink-500/30">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-hero text-white text-sm font-semibold">
                    {t.name}
                  </div>
                  <div className="text-[0.65rem] text-pink-300/80 uppercase tracking-[0.2em]">
                    {t.proc}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="px-4 py-24 relative overflow-hidden bg-[#050308]">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/25 via-transparent to-violet-900/25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full blur-3xl opacity-20 bg-pink-500 pointer-events-none orb-drift" />

      <Reveal>
        <div className="relative z-10 text-center max-w-md mx-auto">
          <span className="text-[0.7rem] tracking-[0.3em] uppercase text-pink-300/80 font-semibold font-hero block mb-4">
            Próximo Passo
          </span>
          <h2
            className="font-display text-5xl sm:text-6xl text-white leading-[0.95] mb-5"
            style={{ fontWeight: 900 }}
          >
            Pronta para
            <br />
            <span className="italic shimmer-text">se transformar?</span>
          </h2>
          <p className="font-body text-white/50 text-sm leading-relaxed mb-10 max-w-sm mx-auto">
            Vagas limitadas por semana. Garanta sua avaliação gratuita e
            personalizada agora mesmo.
          </p>

          <a
            href={wppLink("Olá! Quero agendar minha avaliação gratuita!")}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-glow block w-full py-5 rounded-2xl font-hero font-bold text-white text-base tracking-[0.2em] relative overflow-hidden group gradient-anim"
            style={{
              background:
                "linear-gradient(135deg, #ec4899, #a855f7, #ec4899)",
              backgroundSize: "200% 200%",
            }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              <span>💬</span>
              FALAR NO WHATSAPP
            </span>
            <span className="absolute inset-0 bg-white/15 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>

          <div className="flex items-center justify-center gap-5 mt-6 flex-wrap">
            {["Sem compromisso", "Resposta imediata", "100% gratuito"].map(
              (l, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <span className="text-emerald-400 text-xs">✓</span>
                  <span className="font-body text-white/40 text-[0.7rem] tracking-wider">
                    {l}
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href={wppLink("Olá! Quero agendar minha avaliação na Lumière.")}
      target="_blank"
      rel="noopener noreferrer"
      className="wpp-glow fixed bottom-5 right-5 z-50 w-16 h-16 rounded-full flex items-center justify-center text-white"
      style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)" }}
      aria-label="Falar no WhatsApp"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

function Footer() {
  return (
    <footer className="px-4 py-12 border-t border-white/5 bg-[#050308]">
      <div className="text-center max-w-md mx-auto">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="relative w-7 h-7">
            <div className="absolute inset-0 conic-ring rounded-full spin-slow opacity-80" />
            <div className="absolute inset-[3px] rounded-full bg-[#050308] flex items-center justify-center">
              <span className="text-pink-300 text-xs font-hero font-bold">L</span>
            </div>
          </div>
          <h3 className="font-display text-2xl shimmer-text" style={{ fontWeight: 700 }}>
            Lumière
          </h3>
        </div>
        <p className="font-body text-white/30 text-[0.7rem] tracking-[0.3em] uppercase mb-6">
          Estética Avançada · Beleza de Elite
        </p>
        <div className="flex items-center justify-center gap-6 mb-6">
          {["Instagram", "WhatsApp", "Agendamento"].map((link) => (
            <a
              key={link}
              href={
                link === "WhatsApp" || link === "Agendamento"
                  ? wppLink("Olá! Quero agendar minha avaliação.")
                  : "#"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[0.7rem] text-white/40 hover:text-pink-300 transition-colors tracking-[0.2em] uppercase"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="font-body text-white/20 text-[0.7rem]">
          © 2026 Lumière. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}

function LandingPageEstetica() {
  return (
    <div className="min-h-screen font-body relative bg-[#050308] overflow-x-hidden text-white">
      <GlobalStyles />
      <Nav />
      <HeroSection />
      <MarqueeBand />
      <ProceduresSection />
      <MarqueeBand reverse />
      <TrustSection />
      <TestimonialsSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
