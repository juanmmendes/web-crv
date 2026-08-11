import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  ExternalLink,
  Database,
  Boxes,
  BadgeCheck,
  Shield,
  Bot,
  Code2,
  Network,
  Rocket,
  Globe,
  Brain,
  Users,
  Puzzle,
  Lightbulb,
  ScanSearch,
  MessagesSquare,
  TerminalSquare,
  Gamepad2,
  MessageCircle,
  Star,
  Trophy,
  Sparkles,
  Palette,
  Newspaper,
  FileText,
  Lock,
  QrCode,
} from "lucide-react";


/* ============================== TIPOS ============================== */
type SectionTitleProps = {
  icon?: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle?: string;
};

type ContactItemProps = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href?: string;
  onClick?: () => void;
  tooltip?: string;
};

type GitHubUser = {
  login: string;
  public_repos: number;
  avatar_url?: string;
  followers?: number;
  public_gists?: number;
  created_at?: string;
};

type GitHubRepo = {
  id: number;
  name: string;
  html_url: string;
  description?: string | null;
  stargazers_count: number;
  forks_count: number;
  language?: string | null;
  pushed_at: string;
};

type AchievementsData = {
  followers: number;
  public_repos: number;
  public_gists: number;
  since: number | null;
};

type BlogArticle = {
  title: string;
  url: string;
  excerpt: string;
  tags: string[];
  Icon?: React.ComponentType<{ className?: string }>;
  /** Capa do artigo. Sem ela, o cartão usa a capa própria com o ícone. */
  image?: string;
  /** Gradiente da capa própria. */
  tint: string;
};

/* ============================== GITHUB ============================== */
/**
 * Cache por URL, compartilhado entre as seções.
 *
 * Quatro componentes (avatar, projetos, linguagens e números) pediam os mesmos
 * dois endpoints, gastando 6 requisições a cada carga da página. O limite
 * anônimo do GitHub é de 60 por hora por IP — o currículo estourava a cota
 * sozinho e ficava mostrando lista vazia e zeros. Agora são 2 requisições.
 *
 * A promise rejeitada também fica em cache, de propósito: se o GitHub barrou,
 * não adianta as outras três seções tentarem de novo na mesma carga.
 */
const GH_USER = "https://api.github.com/users/juanmmendes";
const GH_REPOS = `${GH_USER}/repos?per_page=100`;

const ghCache = new Map<string, Promise<unknown>>();

function ghFetch<T>(url: string): Promise<T> {
  let p = ghCache.get(url);
  if (!p) {
    p = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`GitHub respondeu ${r.status}`);
      return r.json();
    });
    ghCache.set(url, p);
  }
  return p as Promise<T>;
}

/* ============================== APP ============================== */
// 🚀 Currículo Web — Juan Mendes (Mobile-First Overflow-Safe)

export default function PortfolioJuanMendes() {
  const reduce = useReducedMotion();
  useHeavyScroll(!reduce);

  return (
    <div className="relative min-h-screen text-slate-100 overflow-x-hidden">
      <GlobalOverflowReset />
      <AuroraBG />
      <CursorGlow />
      <GridFX />
      <ScrollProgress />
      <NavBar />

      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-hidden">
        <Hero />
        <ContactStrip />
        <AboutMe />

        {/* GRID DE DUAS COLUNAS: só o que precisa ficar lado a lado.
            Blog e Formação saíram daqui — presos na coluna de 2/3 eles
            deixavam a metade direita da página vazia depois que a coluna
            lateral acabava. */}
        <div className="grid lg:grid-cols-3 gap-5 sm:gap-6 mt-8 items-stretch">
          <div className="lg:col-span-2 space-y-5 sm:space-y-6 min-w-0">
            <ProjectsFromGitHub username="juanmmendes" />
            <TopLanguages username="juanmmendes" />
            <Experience />
          </div>
          {/* flex + o LinkedIn com grow: a coluna termina rente à Experiência */}
          <div className="flex flex-col gap-5 sm:gap-6 min-w-0">
            <TechStack />
            <Services />
            <Achievements username="juanmmendes" />
            <LinkedInBadge vanity="juan-mendes-739084273" />
          </div>
        </div>

        {/* Largura total: os artigos cabem numa fileira só */}
        <div className="mt-5 sm:mt-6 space-y-5 sm:space-y-6">
          <BlogArticles />
          <Education />
        </div>

        <Footer />
      </main>

      <DevSmoke />
    </div>
  );
}

/* ============================== RESET GLOBAL ============================== */
function GlobalOverflowReset() {
  return (
    <style>{`
      html, body { overflow-x: hidden; }
      /* rolagem suave + folga para a navbar sticky não cobrir a âncora */
      html { scroll-behavior: smooth; scroll-padding-top: 5.5rem; }
      body {
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        text-rendering: optimizeLegibility;
        background: #05060a;
      }
      * { min-width: 0; }
      img, svg, video, canvas { max-width: 100%; height: auto; }
      .clip-content { overflow: hidden; }
      .no-track-overflow { word-break: break-word; overflow-wrap: anywhere; }

      ::selection { background: rgba(129,140,248,.32); }

      /* scrollbar discreta, no tom do site */
      * { scrollbar-width: thin; scrollbar-color: rgba(148,163,184,.30) transparent; }
      ::-webkit-scrollbar { width: 10px; height: 10px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb {
        background: rgba(148,163,184,.28);
        border-radius: 999px;
        border: 3px solid transparent;
        background-clip: content-box;
      }
      ::-webkit-scrollbar-thumb:hover { background: rgba(148,163,184,.45); background-clip: content-box; }

      /* ---------- Parallax ligado ao scroll ----------
         Entrada e saída são DUAS animações em elementos diferentes, e não uma
         só na faixa "cover". Com cover, o progresso é medido na travessia
         inteira da viewport: o primeiro cartão da página nasce no comeco da
         faixa (translúcido) e o último morre no fim dela (sumindo) — nenhum
         dos dois alcançava o trecho opaco. Com "entry", quem já está visível
         no carregamento tem progresso 100% e nasce opaco; com "exit", quem
         nunca chega a sair pelo topo fica parado no quadro inicial, opaco. */
      @supports (animation-timeline: view()) {
        .float-in {
          animation: floatIn linear both;
          animation-timeline: view();
          animation-range: entry 0% entry 88%;
        }
        @keyframes floatIn {
          from { opacity: 0; transform: translate3d(0, 44px, 0) scale(.988); }
          to   { opacity: 1; transform: none; }
        }

        .float-out {
          animation: floatOut linear both;
          animation-timeline: view();
          animation-range: exit 12% exit 100%;
        }
        @keyframes floatOut {
          from { opacity: 1; transform: none; }
          to   { opacity: 0; transform: translate3d(0, -44px, 0) scale(.988); }
        }
      }

      /* Fundo anda menos que o conteúdo: é isso que cria a profundidade. */
      @supports (animation-timeline: scroll()) {
        .bg-parallax {
          animation: bgDrift linear both;
          animation-timeline: scroll(root block);
          will-change: transform;
        }
        @keyframes bgDrift {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(0, -14%, 0); }
        }
      }

      @media (prefers-reduced-motion: reduce) {
        html { scroll-behavior: auto; }
        .float-in, .float-out, .bg-parallax { animation: none !important; opacity: 1 !important; transform: none !important; }
        *, *::before, *::after {
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .01ms !important;
        }
      }
    `}</style>
  );
}

/* ============================== DECOR ============================== */
function AuroraBG() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="fixed inset-0 -z-20 clip-content pointer-events-none">
      <div className="absolute inset-0 bg-[#05060a]" />

      {/* Washes de cor em radial-gradient: mesmo visual dos blobs, sem filtro
          blur e sem repaint — o compositor rasteriza uma vez e esquece.
          O -inset-y estica a camada para ela ter folga ao deslizar no parallax. */}
      <div
        className="bg-parallax absolute -inset-y-[15%] inset-x-0"
        style={{
          backgroundImage: [
            "radial-gradient(58vw 58vw at 10% -10%, rgba(217,70,239,.15), transparent 62%)",
            "radial-gradient(50vw 50vw at 95% 18%, rgba(79,70,229,.16), transparent 64%)",
            "radial-gradient(56vw 56vw at 38% 112%, rgba(34,211,238,.10), transparent 62%)",
          ].join(","),
        }}
      />

      {/* Único elemento vivo: respiro lento em transform puro (GPU, zero repaint). */}
      {!reduce && (
        <motion.div
          className="absolute left-1/2 -top-[28vh] h-[78vh] w-[78vh] rounded-full will-change-transform"
          style={{
            background:
              "radial-gradient(closest-side, rgba(139,92,246,.16), rgba(139,92,246,0) 70%)",
          }}
          animate={{ x: ["-62%", "-38%", "-62%"], y: ["0%", "10%", "0%"] }}
          transition={{ duration: 32, ease: "easeInOut", repeat: Infinity }}
        />
      )}

      {/* Vinheta — o que dá o enquadramento de cinema e centra o olho. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 85% at 50% 38%, transparent 42%, rgba(0,0,0,.72) 100%)",
        }}
      />
    </div>
  );
}

function GridFX() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 opacity-[0.08] clip-content">
      <div
        className="w-full h-full"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)",
          backgroundSize: "40px 40px, 40px 40px",
          backgroundPosition: "0 0, 0 0",
          maskImage:
            "radial-gradient(circle at 50% 30%, rgba(0,0,0,1) 40%, rgba(0,0,0,0) 75%)",
        }}
      />
    </div>
  );
}

// Glow do cursor — escreve direto no transform via rAF, sem re-render do React
// e sem blur/mix-blend (o gradiente já é suave, e blend force composite caro).
function CursorGlow() {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    // Em telas de toque não existe cursor: só custaria uma camada extra.
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let x = 0;
    let y = 0;
    const paint = () => {
      raf = 0;
      if (ref.current) ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduce]);

  return (
    <div className="fixed inset-0 -z-[9] pointer-events-none clip-content" aria-hidden>
      <div
        ref={ref}
        className="absolute top-0 left-0 will-change-transform"
        style={{ transform: "translate3d(-9999px, -9999px, 0)" }}
      >
        <div
          className="w-[clamp(220px,32vw,460px)] aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(129,140,248,.16), rgba(244,114,182,.08), rgba(34,211,238,0) 72%)",
          }}
        />
      </div>
    </div>
  );
}

function ScrollProgress() {
  // useScroll + scaleX roda no compositor: nenhum re-render por evento de scroll.
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]">
      <motion.div
        id="scroll-progress-bar"
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full origin-left bg-gradient-to-r from-fuchsia-400/80 via-indigo-400/80 to-cyan-300/80"
      />
    </div>
  );
}

/**
 * Rolagem com inércia — a roda do mouse define um alvo, e a página persegue
 * esse alvo por interpolação. É isso que dá o peso: o conteúdo continua
 * andando um instante depois que você para de rolar.
 *
 * Só no mouse. Em tela de toque o sistema já tem a própria inércia, e
 * atropelá-la deixa a rolagem borrachuda. O laço de rAF encerra assim que a
 * distância zera, então não há nada rodando com a página parada.
 */
const SCROLL_EASE = 0.085; // menor = mais pesado

function useHeavyScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const root = document.documentElement;
    // O scroll-behavior suave do CSS brigaria com o scrollTo de cada frame.
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    let target = window.scrollY;
    let current = target;
    let raf = 0;
    let driving = false;
    let lastWritten = -1; // última posição que ESTE laço escreveu

    const limit = () => root.scrollHeight - window.innerHeight;

    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      driving = false;
    };

    const step = () => {
      /* O evento de scroll é entregue no próximo ciclo de renderização, não na
         hora. Se eu só ouvisse o evento, um step() rodando no meio do caminho
         reescreveria a posição e mascararia o movimento externo — a página
         voltaria para o alvo antigo. Por isso a checagem é aqui, síncrona,
         antes de escrever qualquer coisa. */
      if (lastWritten >= 0 && Math.abs(window.scrollY - lastWritten) > 2) {
        stop();
        current = window.scrollY;
        target = current;
        return;
      }

      const distance = target - current;
      if (Math.abs(distance) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        lastWritten = Math.round(current);
        raf = 0;
        driving = false;
        return;
      }
      current += distance * SCROLL_EASE;
      window.scrollTo(0, current);
      lastWritten = Math.round(current);
      raf = requestAnimationFrame(step);
    };

    const drive = (to: number) => {
      if (!driving) {
        current = window.scrollY;
        driving = true;
      }
      target = Math.max(0, Math.min(limit(), to));
      if (!raf) raf = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // zoom do navegador
      e.preventDefault();
      drive((driving ? target : window.scrollY) + e.deltaY);
    };

    // Âncoras do menu passam pelo mesmo amortecimento, senão o salto do
    // navegador destoaria do resto da navegação.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href")!.slice(1);
      const dest = id ? document.getElementById(id) : root;
      if (!dest) return;
      e.preventDefault();
      const top = dest.getBoundingClientRect().top + window.scrollY - 88;
      drive(top);
    };

    /* Teclado, barra de rolagem, Ctrl+F e restauração de posição movem a página
       por fora do laço. Sem ressincronizar, o deslize retomaria rumo ao alvo
       antigo e arrancaria a página de volta debaixo do usuário. Comparo com a
       última posição que eu mesmo escrevi para distinguir o meu movimento do
       movimento dos outros. */
    const onScroll = () => {
      const y = window.scrollY;
      if (!driving) {
        target = y;
        current = y;
        return;
      }
      if (Math.abs(y - lastWritten) > 2) {
        stop();
        target = y;
        current = y;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
      if (raf) cancelAnimationFrame(raf);
      root.style.scrollBehavior = previousBehavior;
    };
  }, [enabled]);
}

/* ============================== PRIMITIVOS ============================== */

/**
 * Revela o elemento quando ele entra na viewport — e também quando o usuário
 * simplesmente passou direto por ele.
 *
 * Por que não whileInView: o IntersectionObserver só reporta o estado nos
 * momentos de observação. Numa rolagem rápida (ou num reflow) o elemento pode
 * ir de "abaixo da viewport" para "acima" sem nunca ser observado intersectando
 * — e com once:true o cartão ficaria invisível para sempre. Aqui basta o topo
 * estar acima da borda de gatilho, o que também cobre tudo que já ficou para
 * trás. Os listeners se desligam assim que o cartão aparece.
 */
function useRevealOnScroll(
  ref: React.RefObject<HTMLElement | null>,
  skip: boolean
) {
  const [shown, setShown] = useState(skip);

  useEffect(() => {
    if (skip || shown) return;
    let raf = 0;
    const check = () => {
      raf = 0;
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        setShown(true);
      }
    };
    // leituras agrupadas num rAF: um único layout por frame, nunca por evento
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, skip, shown]);

  return shown;
}

/**
 * O navegador sabe animar em função do scroll sozinho?
 *
 * Com animation-timeline: view() o parallax roda inteiro no compositor — sem
 * listener de scroll, sem rAF, sem trabalho na thread principal. Onde não há
 * suporte (Safari/Firefox mais antigos), caímos na revelação em JS, que só
 * aparece e não flutua.
 */
const SUPPORTS_VIEW_TIMELINE =
  typeof CSS !== "undefined" &&
  typeof CSS.supports === "function" &&
  CSS.supports("animation-timeline", "view()");

type CardProps = {
  children: React.ReactNode;
  className?: string;
  /** Tilt 3D acompanhando o mouse. */
  tilt?: boolean;
  /** Vidro com backdrop-blur. */
  glass?: boolean;
  delay?: number;
  /** Estica o cartão para ocupar a altura que sobrar na coluna flex. */
  grow?: boolean;
};

function Card({
  children,
  className = "",
  tilt = true,
  glass = true,
  delay = 0,
  grow = false,
}: CardProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const reduce = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 22, mass: 0.4 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 22, mass: 0.4 });

  const interactive = tilt && !reduce;
  // O float por CSS já cuida de aparecer; o JS só entra como reserva.
  const floats = SUPPORTS_VIEW_TIMELINE && !reduce;
  const shown = useRevealOnScroll(outerRef, floats || !!reduce);

  // Mede o cartão uma vez na entrada do mouse; medir a cada mousemove força
  // reflow síncrono e é o que fazia o tilt engasgar.
  function onEnter() {
    if (!interactive || !innerRef.current) return;
    rectRef.current = innerRef.current.getBoundingClientRect();
  }
  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = interactive ? rectRef.current : null;
    if (!r) return;
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -5);
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 5);
  }
  function reset() {
    rx.set(0);
    ry.set(0);
  }

  /* Três camadas, cada uma dona de um transform: entrada (CSS), saída (CSS) e
     tilt (Framer). Empilhadas no mesmo elemento, uma sobrescreveria a outra. */
  return (
    <div
      ref={outerRef}
      /* grow: a altura precisa atravessar as três camadas para o cartão
         alcançar o fim da coluna. */
      className={
        (floats ? "float-in" : "") + (grow ? " flex min-h-0 flex-1 flex-col" : "")
      }
      style={
        floats
          ? undefined
          : {
              opacity: shown ? 1 : 0,
              transform: shown ? "none" : "translate3d(0,18px,0)",
              transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${delay}s, transform .75s cubic-bezier(.16,1,.3,1) ${delay}s`,
            }
      }
    >
      <div className={(floats ? "float-out" : "") + (grow ? " flex min-h-0 flex-1 flex-col" : "")}>
      <motion.div
        ref={innerRef}
        onMouseEnter={interactive ? onEnter : undefined}
        onMouseMove={interactive ? onMove : undefined}
        onMouseLeave={interactive ? reset : undefined}
        style={interactive ? { transformPerspective: 1100, rotateX, rotateY } : undefined}
        className={
          "relative rounded-3xl border border-white/10 overflow-hidden max-w-full " +
          (grow ? "flex min-h-0 flex-1 flex-col " : "") +
          /* blur-lg em vez de blur-xl: sobre um fundo escuro e suave os dois são
             indistinguíveis, mas com 12 cartões em movimento o raio maior
             custava um frame de 50ms na rolagem. */
          (glass ? "bg-white/[0.085] backdrop-blur-lg " : "bg-white/[0.05] ") +
          "shadow-[inset_0_1px_0_0_rgba(255,255,255,.08),0_24px_70px_-40px_rgba(0,0,0,.95)] " +
          className
        }
      >
        {/* Fio de luz no topo: o brilho do vidro por 1px, em vez de uma camada borrada. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />
        <div className={"relative p-4 sm:p-6 min-w-0 " + (grow ? "flex min-h-0 flex-1 flex-col" : "")}>
          {children}
        </div>
      </motion.div>
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, title, subtitle }: SectionTitleProps) {
  return (
    <div className="flex items-start sm:items-center gap-3 mb-4 min-w-0">
      {Icon ? <Icon className="w-5 h-5 text-indigo-300 shrink-0" /> : null}
      <div className="min-w-0">
        <h3 className="text-lg font-semibold tracking-wide leading-tight supports-[text-wrap:balance]:[text-wrap:balance]">
          {title}
        </h3>
        {subtitle ? (
          <p className="text-sm text-slate-300/80 mt-1 leading-snug break-words">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* ============================== NAV ============================== */
function NavBar() {
  const links = [
    { href: "#projetos", label: "Projetos" },
    { href: "#experiencia", label: "Experiência" },
    { href: "#formacao", label: "Formação" },
    { href: "#contatos", label: "Contato" },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div className="border-b border-white/[0.08] bg-black/60 backdrop-blur-xl backdrop-saturate-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#topo" className="group flex items-center gap-3 min-w-0">
            <span className="relative grid place-items-center shrink-0">
              {/* halo do logo, aceso no hover */}
              <span
                aria-hidden
                className="absolute h-9 w-9 rounded-xl bg-indigo-500/25 blur-md opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />
              <LogoJM size={30} />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block font-semibold tracking-tight text-sm sm:text-base truncate">
                Juan Mendes
              </span>
              <span className="hidden sm:block text-[11px] uppercase tracking-[0.18em] text-slate-400/80 truncate">
                Automation Developer
              </span>
            </span>
          </a>

          <nav className="hidden sm:flex items-center gap-1 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative px-3 py-2 rounded-lg text-slate-300/85 transition-colors hover:text-white
                           after:absolute after:left-3 after:right-3 after:bottom-1.5 after:h-px
                           after:origin-left after:scale-x-0 after:bg-gradient-to-r
                           after:from-fuchsia-400/70 after:via-indigo-400/70 after:to-cyan-300/70
                           after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="https://jotaflows.com.br/"
            target="_blank"
            rel="noreferrer"
            className="sm:hidden inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs bg-white/10 hover:bg-white/20 transition"
          >
            <Globe className="w-3.5 h-3.5" /> JotaFlows
          </a>
        </div>
      </div>
      {/* fio de luz sob o header, some conforme a página rola */}
      <div
        aria-hidden
        className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </header>
  );
}

/* LOGO “J” */
function LogoJM({ size = 40 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className="drop-shadow-[0_0_12px_rgba(99,102,241,.35)]"
    >
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="50%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#g)" opacity="0.15" />
      <path
        d="M44 16v20a12 12 0 0 1-12 12h-8"
        stroke="url(#g)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M20 48h10" stroke="url(#g)" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

/* ============================== HERO ============================== */
function Hero() {
  return (
    <section id="topo" className="pt-8 md:pt-12">
      {/* Herói um pouco mais aceso que os demais: é o primeiro contato. */}
      <Card className="!bg-white/[0.11] !border-white/[0.16]">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-6 lg:gap-8 items-center min-w-0">
          <div className="min-w-0">
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight leading-tight supports-[text-wrap:balance]:[text-wrap:balance]"
            >
              <span className="inline-flex items-center gap-3 min-w-0">
                <LogoJM />
                <span className="truncate">Juan Mendes</span>
              </span>
            </motion.h1>
            <p className="mt-3 text-base md:text-xl text-slate-200/90">
              Automation Developer • n8n, AI Agents & API Integration
            </p>
            <p className="mt-4 text-slate-200/85 leading-relaxed max-w-3xl">
              Construo fluxos e agentes autônomos que rodam em produção,
              integrando APIs, bancos de dados, CRMs e modelos de IA para
              automatizar processos de ponta a ponta. Hoje faço isso na{" "}
              <strong>Marinho Mendes Advogados</strong>, enquanto curso Sistemas
              de Informação no UNASP.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#contatos"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-indigo-600/90 hover:bg-indigo-500 transition shadow-lg"
              >
                <Rocket className="w-4 h-4" /> Fale comigo
              </a>
              <a
                href="https://jotaflows.com.br/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2 bg-white/10 hover:bg-white/20 transition"
              >
                <Globe className="w-4 h-4" /> JotaFlows
              </a>
            </div>
          </div>

          <div className="relative min-w-0">
            <AvatarOrb />
          </div>
        </div>
      </Card>
    </section>
  );
}

/**
 * A foto vem de github.com/<user>.png, um redirect direto para o CDN.
 *
 * Antes ela saía do avatar_url devolvido pela API — que tem cota de 60/hora por
 * IP. Quando a cota estourava, a resposta era 403 e o rosto simplesmente sumia,
 * dando lugar ao emoji. Por esta URL a foto sempre carrega, e ainda economiza
 * uma requisição da cota.
 */
function AvatarOrb() {
  const [broken, setBroken] = useState(false);
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] rounded-[2rem] border border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] to-transparent" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(closest-side, rgba(139,92,246,.30), rgba(56,189,248,.16), transparent 78%)",
        }}
      />
      <div className="absolute inset-0 m-4 sm:m-6 rounded-2xl bg-black/30 flex items-center justify-center">
        {broken ? (
          <div className="text-6xl md:text-7xl">🧠</div>
        ) : (
          <img
            src="https://github.com/juanmmendes.png"
            alt="Juan Mendes"
            onError={() => setBroken(true)}
            className="w-28 h-28 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-full ring-4 ring-white/20 shadow-2xl object-cover"
          />
        )}
      </div>
    </div>
  );
}

/* ============================== CONTATOS ============================== */
function ContactStrip() {
  const copy = (text: string) => navigator.clipboard?.writeText(text);
  return (
    <section id="contatos" className="mt-6">
      <Card>
        <SectionTitle
          icon={Network}
          title="Contato e Redes"
          subtitle="Networking e colaboração"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 min-w-0">
          <ContactItem
            icon={Mail}
            label="E-mail"
            value="juan.zx016@gmail.com"
            href="mailto:juan.zx016@gmail.com"
          />
          <ContactItem
            icon={Phone}
            label="Telefone"
            value="(19) 99979-1601"
            href="tel:+5519999791601"
          />
          <ContactItem
            icon={MessageCircle}
            label="Discord"
            value="724413788203253773"
            onClick={() => copy("724413788203253773")}
            tooltip="Copiar ID"
          />
          <ContactItem
            icon={Linkedin}
            label="LinkedIn"
            value="/in/juan-mendes-739084273"
            href="https://www.linkedin.com/in/juan-mendes-739084273"
          />
          <ContactItem
            icon={Github}
            label="GitHub"
            value="juanmmendes"
            href="https://github.com/juanmmendes"
          />
          <ContactItem
            icon={Gamepad2}
            label="Steam"
            value="Perfil"
            href="https://steamcommunity.com/profiles/76561199305304396"
          />
        </div>
      </Card>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  onClick,
  tooltip,
}: ContactItemProps) {
  const content = (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition border border-white/10 cursor-pointer">
      <Icon className="w-4 h-4 text-indigo-300 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="text-xs uppercase tracking-wider text-slate-300/80">
          {label}
        </div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
      {href ? <ExternalLink className="w-3.5 h-3.5 ml-auto opacity-70 shrink-0" /> : null}
    </div>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" title={tooltip} className="block w-full">
      {content}
    </a>
  ) : (
    <button onClick={onClick} title={tooltip} className="text-left w-full">
      {content}
    </button>
  );
}

/* ============================== STACK ============================== */
/* Um único lugar para stack. Antes isso vivia em quatro listas quase iguais
   (marquee, grade "Stack & Foco", chips de linguagens e chips de áreas). */
function TechStack() {
  const groups: { icon: React.ComponentType<{ className?: string }>; title: string; items: string[] }[] = [
    {
      icon: Bot,
      title: "Automação & IA",
      items: ["n8n", "AI Agents", "Claude / GPT", "Webhooks", "OAuth 2.0"],
    },
    {
      icon: Code2,
      title: "Back-end",
      items: ["Node.js", "TypeScript", "Python", "APIs RESTful", "Django / Flask"],
    },
    {
      icon: Database,
      title: "Dados",
      items: ["PostgreSQL", "Supabase", "SQL", "ETL", "Power BI"],
    },
    {
      icon: Boxes,
      title: "Front-end & Infra",
      items: ["React", "Next.js", "Angular", "Tailwind", "Docker", "CI/CD"],
    },
  ];

  return (
    <Card>
      <SectionTitle
        icon={TerminalSquare}
        title="Com o que eu construo"
        subtitle="O que eu utilizo no meu dia a dia"
      />
      {/* Chips compactas de propósito: são elas que quebram em mais linhas
          quando a coluna estreita, e era esse crescimento que empurrava a
          coluna direita para baixo do fim da Experiência. */}
      <div className="space-y-3.5 min-w-0">
        {groups.map((g) => (
          <div key={g.title} className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <g.icon className="w-4 h-4 text-teal-300 shrink-0" />
              <span className="text-xs uppercase tracking-wider text-slate-300/80">
                {g.title}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {g.items.map((it) => (
                <span
                  key={it}
                  className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10"
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ============================== PROJETOS EM DESTAQUE (GitHub) ============================== */
function ProjectsFromGitHub({ username }: { username: string }) {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [u, r] = await Promise.all([
          ghFetch<GitHubUser>(GH_USER),
          ghFetch<GitHubRepo[]>(GH_REPOS),
        ]);
        setUser(u);
        /* Curadoria por conteúdo, não por data.
           Ordenar por "atualizado há menos tempo" enchia a vitrine de repos
           sem descrição (blog-renderizado, cv-angular, Painel-IA...). Aqui só
           entra repositório que o dono se deu ao trabalho de descrever — e a
           descrição-padrão que o Vite/CRA deixa não conta como descrição. */
        const BOILERPLATE = /this template provides|getting started with create react app/i;
        // Fora da vitrine: portfólios antigos e o próprio código deste site —
        // mostrar a página dentro dela mesma não agrega.
        const FORA = new Set(["portfolio", "web-crv", "juanmmendes", "juanmmendes.github.io"]);
        const curated = (Array.isArray(r) ? r : [])
          .filter((repo) => {
            if (FORA.has(repo.name)) return false;
            const d = (repo.description || "").trim();
            return d.length > 40 && !BOILERPLATE.test(d);
          })
          .sort(
            (a, b) =>
              b.stargazers_count - a.stargazers_count ||
              new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
          );
        setRepos(curated.slice(0, 6));
      } catch (err: unknown) {
        console.error("[ProjectsFromGitHub] fetch failed:", err);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [username]);

  return (
    <section id="projetos">
      <Card>
        <SectionTitle
          icon={Github}
          title="Projetos em Destaque (GitHub)"
          subtitle={user ? `@${user.login} • ${user.public_repos} repositórios` : "Integração via API pública do GitHub"}
        />
        {loading ? (
          /* Esqueleto com a mesma forma dos 6 cartões reais: a altura da página
             não muda quando o GitHub responde (sem pulo de layout, sem reveal
             perdido nos cartões vizinhos). */
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0" aria-hidden>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl p-4 bg-white/5 border border-white/10 h-full">
                <div className="h-4 w-1/2 rounded bg-white/10 animate-pulse" />
                <div className="mt-3 h-3 w-full rounded bg-white/[0.07] animate-pulse" />
                <div className="mt-2 h-3 w-4/5 rounded bg-white/[0.07] animate-pulse" />
                <div className="mt-4 h-3 w-2/3 rounded bg-white/5 animate-pulse" />
              </div>
            ))}
          </div>
        ) : failed ? (
          /* A API do GitHub limita 60 chamadas por hora por IP. Estourando a
             cota, é melhor mandar a pessoa para o perfil do que deixar um
             bloco vazio dando a impressão de que não existe projeto nenhum. */
          <div className="rounded-2xl p-6 bg-white/5 border border-white/10 text-center">
            <p className="text-sm text-slate-300/90">
              O GitHub limitou as consultas deste endereço por agora.
            </p>
            <a
              href="https://github.com/juanmmendes?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 bg-indigo-600/90 hover:bg-indigo-500 transition shadow text-sm"
            >
              <Github className="w-3.5 h-3.5" /> Ver os repositórios no GitHub
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
            {repos.map((repo) => (
              <a key={repo.id} href={repo.html_url} target="_blank" rel="noreferrer" className="group block min-w-0">
                <div className="rounded-2xl p-4 bg-white/5 border border-white/10 hover:bg-white/10 transition h-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/0 via-indigo-500/0 to-cyan-400/0 group-hover:from-fuchsia-500/10 group-hover:via-indigo-500/10 group-hover:to-cyan-400/10 blur-xl" />
                  <div className="relative flex items-center gap-2 min-w-0">
                    <span className="text-sm font-semibold group-hover:text-white truncate">{repo.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
                  </div>
                  {/* line-clamp: uma descrição longa no GitHub esticava só um
                      cartão e quebrava o alinhamento da grade inteira. */}
                  <p className="relative text-sm text-slate-300/90 mt-1 break-words line-clamp-3">
                    {repo.description || "Sem descrição."}
                  </p>
                  <div className="relative mt-3 text-xs flex flex-wrap items-center gap-3 text-slate-300/80">
                    <span>
                      <Star className="inline w-3 h-3 mr-1" /> {repo.stargazers_count}
                    </span>
                    <span>⬚ {repo.forks_count}</span>
                    {repo.language ? <span>⌘ {repo.language}</span> : null}
                    <span className="ml-auto">Atualizado {new Date(repo.pushed_at).toLocaleDateString("pt-BR")}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </Card>
    </section>
  );
}

/* ============================== LINGUAGENS EM EVIDÊNCIA ============================== */
function TopLanguages({ username }: { username: string }) {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  useEffect(() => {
    fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
      .then((r) => r.json() as Promise<GitHubRepo[]>)
      .then((data) => setRepos(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, [username]);

  const langCount = useMemo(() => {
    const m = new Map<string, number>();
    repos.forEach((r) => r.language && m.set(r.language, (m.get(r.language) || 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [repos]);
  const total = langCount.reduce((acc, [, c]) => acc + c, 0) || 1;

  return (
    <Card>
      <SectionTitle icon={Palette} title="Linguagens em Evidência" subtitle="Distribuição por repositórios" />
      {/* min-h reserva o espaço das 6 barras: nada pula quando o fetch volta */}
      <div className="space-y-3 min-w-0 min-h-[13.5rem]">
        {langCount.map(([lang, count]) => (
          <div key={lang} className="min-w-0">
            <div className="flex justify-between gap-3 text-xs text-slate-300/80">
              <span className="truncate">{lang}</span>
              <span className="shrink-0">{Math.round((count / total) * 100)}%</span>
            </div>
            <div className="h-2 mt-1 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-cyan-300 transition-[width] duration-1000 ease-out"
                style={{ width: `${(count / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
        {langCount.length === 0 && (
          <div className="text-sm text-slate-300/80">Sem dados de linguagens disponíveis.</div>
        )}
      </div>
    </Card>
  );
}

/* ============================== EXPERIÊNCIA ============================== */
function Experience() {
  const items = [
    {
      title: "Desenvolvedor de software na Marinho Mendes Advogados",
      period: "jun/2025 até hoje",
      location: "Campinas/SP",
      bullets: [
        "Arquitetando automações jurídicas com Node.js/TypeScript, PostgreSQL (Supabase) e N8N.",
        "Implementação de arquitetura orientada a eventos e microserviços para otimização operacional.",
        "Stack: Node.js • PostgreSQL • N8N • Docker • RESTful APIs • WebHooks • OAuth 2.0.",
        "Arquitetura: Event Sourcing • DDD • CI/CD • Filas • Integração Multicanal.",
      ],
    },
    {
      title: "Auxiliar administrativo no Condomínio Monterrey Reserva",
      period: "out/2024 a jun/2025",
      location: "Monte Mor/SP",
      bullets: [
        "Atendimento a condôminos e fornecedores; suporte administrativo, financeiro e operacional.",
        "Organização de contratos, relatórios e correspondências; apoio a assembleias e reuniões.",
        "Acompanhamento de serviços terceirizados e rotinas de manutenção das áreas comuns.",
      ],
    },
    {
      title: "Estagiário de TI no UNASP Hortolândia",
      period: "jan/2022 a nov/2024",
      location: "Hortolândia/SP",
      bullets: [
        "Participação em manutenção de sistemas, suporte a hardware/software e atendimento a usuários.",
        "Aplicação prática de conhecimentos e fortalecimento de trabalho em equipe e resolução de problemas.",
      ],
    },
  ];

  return (
    <section id="experiencia">
      <Card>
        <SectionTitle icon={BriefcaseIcon} title="Experiência" />
        <div className="space-y-5 min-w-0">
          {items.map((it, idx) => (
            <div key={idx} className="relative pl-5 border-l border-white/10 min-w-0">
              <span
                className="absolute left-0 top-2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400 shadow"
                aria-hidden
              />
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                <h4 className="font-semibold break-words">{it.title}</h4>
                <span className="text-xs text-slate-300/80">• {it.location}</span>
              </div>
              <div className="text-xs text-slate-300/80 mt-0.5">{it.period}</div>
              <ul className="mt-2 text-sm list-disc pl-4 space-y-1 text-slate-200/90">
                {it.bullets.map((b, i) => (
                  <li key={i} className="break-words">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function BriefcaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-indigo-300" {...props}>
      <path d="M9 6V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1" />
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M3 13h18" />
    </svg>
  );
}

/* ============================== BLOG ============================== */
function BlogArticles() {
  const articles: BlogArticle[] = [
    {
      title: "Ransomware e Vazamento de Dados: como proteger sua organização",
      url: "https://www.marinhomendes.adv.br/blog/ransomware-e-vazamento-de-dados/",
      excerpt:
        "O que acontece depois do sequestro dos dados: do primeiro acesso indevido ao dever de comunicar a ANPD e os titulares.",
      tags: ["Segurança", "LGPD", "Risco"],
      Icon: Lock,
      tint: "from-rose-500/25 via-orange-400/15 to-amber-300/10",
    },
    {
      title: "LGPD na Era da IA Generativa: riscos, limites e boas práticas",
      url: "https://www.marinhomendes.adv.br/blog/lgpd-na-era-da-ia-generativa/",
      excerpt:
        "Onde a base legal para tratar dados pessoais esbarra em modelos que aprendem com tudo que recebem.",
      tags: ["LGPD", "IA", "Governança"],
      Icon: Shield,
      tint: "from-violet-500/25 via-indigo-400/15 to-sky-300/10",
    },
    {
      title: "O uso da IA Generativa: como garantir a segurança e a precisão?",
      url: "https://www.marinhomendes.adv.br/blog/ia-direito-seguranca/",
      excerpt:
        "Alucinação de modelo em contexto jurídico não é curiosidade técnica: é risco de peça errada protocolada.",
      tags: ["LGPD", "Compliance"],
      Icon: FileText,
      tint: "from-emerald-500/25 via-teal-400/15 to-cyan-300/10",
    },
    {
      title: "Advocacia & Tecnologia: visão prática",
      url: "https://www.marinhomendes.adv.br/blog/advocacia-e-tecnologia/",
      excerpt:
        "O que realmente muda na rotina do escritório quando a automação entra, e o que continua sendo trabalho humano.",
      tags: ["Tecnologia", "Prática Jurídica"],
      Icon: Newspaper,
      tint: "from-fuchsia-500/25 via-purple-400/15 to-indigo-300/10",
    },
  ];

  return (
    <section id="blog">
      <Card>
        <SectionTitle
          icon={Newspaper}
          title="Artigos do Blog"
          subtitle="Textos que escrevi sobre LGPD, segurança e IA. Boa leitura."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 min-w-0">
          {articles.map(({ title, url, excerpt, tags, Icon, image, tint }, i) => (
            <a key={i} href={url} target="_blank" rel="noreferrer" className="group block min-w-0">
              <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white/5 border border-white/10 transition group-hover:bg-white/[0.08] group-hover:border-white/20">
                {/* Capa: usa a imagem do artigo quando houver; senão, uma capa
                    própria com o ícone do tema. */}
                <div className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${tint}`}>
                  {image ? (
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center">
                      {Icon ? <Icon className="w-9 h-9 text-white/50" /> : null}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-black/50 border border-white/15 backdrop-blur-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 min-w-0">
                  <h4 className="font-semibold leading-snug break-words group-hover:text-white">
                    {title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300/85 leading-relaxed break-words">
                    {excerpt}
                  </p>
                  <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs text-indigo-300/90">
                    Ler artigo <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </article>
            </a>
          ))}
        </div>
      </Card>
    </section>
  );
}

/* ============================== FORMAÇÃO ============================== */
function Education() {
  return (
    <section id="formacao">
      <Card>
        <SectionTitle icon={HatIcon} title="Formação Acadêmica" />
        <ul className="space-y-4 min-w-0">
          <li>
            <div className="font-semibold break-words">Bacharelado em Sistemas da Informação (em curso)</div>
            <div className="text-sm text-slate-300/80">Centro Universitário Adventista de São Paulo, fev/2025 a dez/2028</div>
          </li>
          <li>
            <div className="font-semibold break-words">Técnico Integrado em Ciências da Computação e Informática</div>
            <div className="text-sm text-slate-300/80">Centro Universitário Adventista de São Paulo, jan/2022 a dez/2024</div>

            {/* PROJETO DE TCC — Quick Location */}
            <div className="mt-3 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center gap-2 mb-1">
                <QrCode className="w-4 h-4 text-indigo-300" />
                <span className="font-semibold">Projeto de TCC: Quick Location (Controle de Acesso por QR Code)</span>
              
              </div>
              <p className="text-sm text-slate-200/90 leading-relaxed">
                Desenvolvi uma plataforma web de <strong>check-in/out por QR Code</strong> com <strong>rastreamento em tempo real</strong>, trilha de auditoria e painéis de presença, com foco em <strong>segurança, escalabilidade e usabilidade</strong>.
              </p>
              <ul className="mt-2 text-sm list-disc pl-5 space-y-1 text-slate-200/90">
                <li>
                  <strong>Arquitetura e MVP:</strong> full-stack em <strong>arquitetura MVC</strong> (PHP, Node.js/Express, HTML/CSS/JS, BD relacional) e <strong>MVP já publicado e funcional</strong>, com landing e planos.
                </li>
                <li>
                  <strong>Dados & SQL:</strong> consultas para presença/ausência, entradas sem saída e inconsistências.
                </li>
                <li>
                  <strong>Segurança:</strong> HTTPS, criptografia em repouso (AES-256), MFA, RBAC, logging e monitoramento.
                </li>
                <li>
                  <strong>Mapas & QR:</strong> Leaflet/Google Maps + QRCode.js/ZXing; visualização espacial e rastreio em tempo real.
                </li>
                <li>
                  <strong>Operação & relatórios:</strong> permanência, rotas, áreas visitadas; rotinas administrativas e pontos de instalação de QR.
                </li>
              </ul>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">PHP (MVC)</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">Node.js (Express)</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">JavaScript</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">MySQL/PostgreSQL</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">Leaflet</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">QRCode.js/ZXing</span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 border border-white/10">REST APIs</span>
              </div>
              <div className="mt-3">
                <a
                  href="https://www.projetomed.com.br/TECTI/2024/3TIC/grupo06/quickLocation/public/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 bg-indigo-600/90 hover:bg-indigo-500 transition shadow"
                >
                  <ExternalLink className="w-3.5 h-3.5" /> Ver site / demo
                </a>
              </div>
            </div>
          </li>
        </ul>
      </Card>
    </section>
  );
}

function HatIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-indigo-300" {...props}>
      <path d="M3 10l9-5 9 5-9 5-9-5z" />
      <path d="M21 10v6" />
      <path d="M3 10v6a9 4 0 0 0 18 0" />
    </svg>
  );
}

/* ============================== LINKEDIN ============================== */
/* Enxuto de propósito: nome, empresa e faculdade já aparecem no herói, em
   Experiência e em Formação. Aqui fica só o que é do LinkedIn — o headline. */
/**
 * Sem chamada de API: a LinkedIn devolve 401 na API oficial (exige OAuth com
 * app aprovado) e 403 na interna, e num site estático não há onde guardar
 * segredo. O conteúdo abaixo é o texto real do perfil, mantido à mão.
 */
const LINKEDIN = {
  headline: "Automation Developer | n8n, AI Agents & API Integration",
  /* Curto de propósito: o parágrafo tem line-clamp-4 para segurar a altura do
     cartão, e é o convite do fim que sumiria se o texto passasse disso. */
  about:
    "Lá eu publico os bastidores das automações que coloco no ar. Chega junto para trocar ideia. Vamos nos conectar.",
  empresa: "Marinho Mendes Advogados",
};

function LinkedInBadge({ vanity = "juan-mendes-739084273" }: { vanity?: string }) {
  return (
    <Card grow>
      <SectionTitle icon={Linkedin} title="LinkedIn" subtitle="Onde eu escrevo sobre o que construo" />

      <div
        id="linkedin-glass"
        className="flex min-h-0 flex-1 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-4"
      >
        <div className="flex items-center gap-3.5">
          <img
            src="https://github.com/juanmmendes.png"
            alt=""
            loading="lazy"
            className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white/15"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold leading-tight">Juan Mendes</span>
              <Linkedin className="h-3.5 w-3.5 shrink-0 text-[#0a66c2]" />
            </div>
            <div className="mt-0.5 text-[13px] leading-snug text-slate-300/85">
              {LINKEDIN.headline}
            </div>
          </div>
        </div>

        {/* Sem as chips de stack: elas repetiriam o cartão "Com o que eu
            construo", que está nesta mesma coluna logo acima — e era a altura
            delas que empurrava a coluna para baixo da Experiência. */}
        {/* line-clamp: sem teto, o resumo ganha linhas conforme a coluna
            estreita e empurra o cartão para baixo da Experiência justamente
            nas larguras menores. Com teto, a folga fica para o grow absorver. */}
        <p className="mt-4 line-clamp-4 border-l-2 border-[#0a66c2]/50 pl-3 text-[13px] leading-relaxed text-slate-300/80">
          {LINKEDIN.about}
        </p>

        {/* mt-auto encosta o rodapé do cartão na base quando ele estica */}
        <div className="mt-auto pt-4">
          <div className="mb-2.5 flex items-center gap-2 text-[12px] text-slate-400/80">
            <BriefcaseIcon className="h-3.5 w-3.5" />
            <span className="truncate">{LINKEDIN.empresa}</span>
          </div>
          <a
            href={`https://www.linkedin.com/in/${vanity}`}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2 text-sm transition-colors hover:border-white/20 hover:bg-white/10"
          >
            Vamos nos conectar <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>
      </div>
    </Card>
  );
}

/* ============================== SERVIÇOS ============================== */
function Services() {
  return (
    <Card>
      <SectionTitle icon={Globe} title="JotaFlows" subtitle="Meu site de serviços de automação" />
      <p className="text-sm text-slate-200/90 leading-relaxed">
        Onde eu atendo quem precisa tirar processo manual do caminho: fluxos em
        n8n, integrações entre sistemas e agentes de IA rodando em produção.
      </p>
      <a
        href="https://jotaflows.com.br/"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-1.5 bg-indigo-600/90 hover:bg-indigo-500 transition shadow text-sm"
      >
        <ExternalLink className="w-3.5 h-3.5" /> jotaflows.com.br
      </a>
    </Card>
  );
}

/* ============================== CONQUISTAS (GitHub) ============================== */
function Achievements({ username }: { username: string }) {
  const [data, setData] = useState<AchievementsData | null>(null);
  const [commits, setCommits] = useState<number | null>(null);

  useEffect(() => {
    async function run() {
      try {
        const u = await ghFetch<GitHubUser>(GH_USER);
        setData({
          followers: u.followers || 0,
          public_repos: u.public_repos || 0,
          public_gists: u.public_gists || 0,
          since: u.created_at ? new Date(u.created_at).getFullYear() : null,
        });
      } catch (err: unknown) {
        console.error("[Achievements] fetch failed:", err);
      }
    }
    run();
  }, [username]);

  useEffect(() => {
    /* Janela móvel de 12 meses, não o ano civil.
       Por ano, o número despencaria para quase zero todo 1º de janeiro e o
       currículo passaria semanas parecendo abandonado. A janela anda junto com
       o calendário: nunca zera e nunca precisa ser editada.
       A busca de commits tem cota própria (10/min anônimo), separada da cota
       de 60/hora do resto — por isso vai numa chamada à parte. */
    const desde = new Date(Date.now() - 365 * 864e5).toISOString().slice(0, 10);
    ghFetch<{ total_count: number }>(
      `https://api.github.com/search/commits?q=author:${username}+author-date:>=${desde}&per_page=1`
    )
      .then((r) => setCommits(typeof r.total_count === "number" ? r.total_count : null))
      .catch((err) => console.error("[Achievements] commits failed:", err));
  }, [username]);

  // Fallbacks SEM optional chaining / nullish coalescing no JSX
  const followers = data ? data.followers : "···";
  const repos = data ? data.public_repos : "···";
  const since = data ? (data.since !== null ? data.since : "···") : "···";
  const commitCount = commits !== null ? commits.toLocaleString("pt-BR") : "···";

  return (
    <Card>
      <SectionTitle icon={Trophy} title="Conquistas & Números" subtitle="GitHub em tempo real" />
      <div className="grid grid-cols-2 gap-3 min-w-0" id="achievements-stats">
        <Stat label="Commits (12 meses)" value={commitCount} />
        <Stat label="Repositórios" value={repos} />
        <Stat label="Followers" value={followers} />
        <Stat label="No GitHub desde" value={since} />
      </div>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl p-4 bg-white/5 border border-white/10 min-w-0">
      <div className="text-xs uppercase tracking-wider text-slate-300/80">{label}</div>
      <div className="mt-1 text-2xl font-bold break-words">{value}</div>
    </div>
  );
}

/* ============================== FOOTER ============================== */
function Footer() {
  return (
    <div className="py-14 text-center text-xs text-slate-400/70">
      © {new Date().getFullYear()} Juan Mendes. Feito com muito Red Bull e cuidado.
    </div>
  );
}

/* ============================== SOBRE MIM + CERTIFICAÇÕES ============================== */
function AboutMe() {
  // Emissor sai do item e vira cabeçalho: eram 11 linhas repetindo o mesmo nome.
  const certificates = [
    "Administrando Banco de Dados",
    "Implementação de Banco de Dados",
    "Análise de Dados no Power BI",
    "Visualizando Dados no Power BI",
    "Inteligência Artificial e o Novo Contexto da Cultura Digital",
    "IA para seu Novo Emprego: do Currículo à Entrevista",
    "Lei Geral de Proteção de Dados (LGPD)",
    "Segurança em Tecnologia da Informação",
    "SharePoint",
    "Oficina de Língua Portuguesa (Gramática)",
    "Curso Postura e Imagem Profissional",
  ];

  return (
    <section className="mt-6">
      <Card>
        <SectionTitle icon={Sparkles} title="Sobre mim" subtitle="O que eu venho entregando, e o que ainda estou aprendendo" />
        {/* items-start impede que a coluna curta seja esticada; o balanço vem
            de mover as soft skills para o lado esquerdo, que sobrava espaço. */}
        <div className="grid lg:grid-cols-3 gap-6 min-w-0 items-start">
          <div className="lg:col-span-2 space-y-3 min-w-0">
            <p className="text-slate-200/90 leading-relaxed">
              Comecei em suporte e hardware, passei por dados e hoje trabalho
              ligando sistemas que não foram feitos para conversar entre si.
              O que me interessa é processo manual virando fluxo que roda
              sozinho e continua rodando quando ninguém está olhando.
            </p>

            <div className="rounded-xl p-4 bg-white/5 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-slate-300/80 mb-2">Entregas recentes</div>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-200/90">
                <li>
                  Fluxos e agentes em <strong>n8n</strong> com OAuth2 e captura
                  multicanal (WhatsApp, Sheets, APIs internas).
                </li>
                <li>
                  APIs <strong>REST</strong> em Node.js/TypeScript sobre{" "}
                  <strong>PostgreSQL</strong>, com logs estruturados e filas.
                </li>
                <li>
                  Pipelines de dados e painéis que respondem perguntas de
                  operação.
                </li>
              </ul>
            </div>

            <div className="rounded-xl p-4 bg-white/5 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-slate-300/80 mb-2">Idiomas</div>
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="px-2.5 py-1 rounded-full bg-white/10">Português (nativo)</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Inglês (conversacional)</span>
                <span className="px-2.5 py-1 rounded-full bg-white/10">Espanhol (conversacional)</span>
              </div>
            </div>

            <div className="rounded-xl p-4 bg-white/5 border border-white/10">
              <div className="text-xs uppercase tracking-wider text-slate-300/80 mb-3">Soft skills</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {[
                  { icon: MessagesSquare, label: "Comunicação" },
                  { icon: Users, label: "Colaboração" },
                  { icon: Puzzle, label: "Resolução de Problemas" },
                  { icon: Lightbulb, label: "Curiosidade Técnica" },
                  { icon: ScanSearch, label: "Atenção a Detalhes" },
                  { icon: Brain, label: "Pensamento Analítico" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-2.5 rounded-lg bg-white/5 border border-white/10 px-3 py-2"
                  >
                    <s.icon className="h-4 w-4 shrink-0 text-indigo-300" />
                    <span className="break-words">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Certificações */}
          <div className="min-w-0">
            <div className="rounded-xl p-4 bg-white/5 border border-white/10">
              <div className="flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                <h4 className="font-semibold">Certificações</h4>
              </div>
              <div className="text-[12px] text-slate-300/80 mb-3 mt-0.5">
                {certificates.length} cursos pela Fundação Bradesco
              </div>
              <ul className="space-y-1.5 text-sm">
                {certificates.map((name) => (
                  <li key={name} className="flex gap-2 leading-snug">
                    <span className="text-emerald-300/60 shrink-0">•</span>
                    <span>{name}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </Card>
    </section>
  );
}

/* ============================== DEV SMOKE (testes leves) ============================== */
function DevSmoke() {
  useEffect(() => {
    try {
      // Seções principais
      console.assert(document.querySelector("#projetos") !== null, "[Smoke] Seção Projetos");
      console.assert(document.getElementById("scroll-progress-bar") !== null, "[Smoke] Progress bar");
      console.assert(document.getElementById("linkedin-glass") !== null, "[Smoke] LinkedIn card");

      // 👇 Testes adicionais: Achievements e TCC
      const stats = document.getElementById("achievements-stats");
      console.assert(stats !== null, "[Smoke] Achievements container existe");
      if (stats) {
        console.assert(stats.children.length === 4, "[Smoke] Achievements deve ter 4 cards");
        console.assert(
          !!Array.from(stats.querySelectorAll("*")).find((el) => el.textContent?.includes("Desde")),
          '[Smoke] Campo "Desde" visível'
        );
      }
      const tccLink = document.querySelector<HTMLAnchorElement>('a[href*="projetomed.com.br/TECTI/2024/3TIC/grupo06/quickLocation/public"]');
      console.assert(!!tccLink, "[Smoke] Link do site/demo do TCC presente");
    } catch (err) {
      console.error("[DevSmoke] falhou:", err);
    }
  }, []);
  return null;
}
