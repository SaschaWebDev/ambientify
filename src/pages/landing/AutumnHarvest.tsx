import { useState, useEffect, useRef, type CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/*  Autumn Harvest — Landing page for Ambientify                       */
/*  Rich autumn / golden fall gardens / harvest aesthetic               */
/*  Warm, abundant, literary — like a beautiful autumn botanical issue  */
/* ------------------------------------------------------------------ */

/* ---------- tiny helpers ------------------------------------------ */

function useScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function RevealSection({
  children,
  className = "",
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: CSSProperties;
}) {
  const { ref, visible } = useScrollReveal(0.1);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: `opacity 1s cubic-bezier(.22,.61,.36,1) ${delay}ms, transform 1s cubic-bezier(.22,.61,.36,1) ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/* ---------- decorative SVG components ------------------------------ */

function MapleLeafIcon({ size = 16, color = "#c2410c" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: "inline-block", verticalAlign: "middle" }}
    >
      <path
        d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
        fill={color}
        opacity={0.9}
      />
      <path d="M12 22L12 10" stroke={color} strokeWidth="1" opacity={0.5} />
    </svg>
  );
}

function AutumnFlourish({ style }: { style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 240 60"
      style={{ width: "200px", height: "50px", ...style }}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* left wheat stalk */}
      <path d="M50 50 Q55 35, 55 20 Q55 10, 52 5" stroke="#d97706" strokeWidth="1.5" fill="none" />
      <path d="M55 35 Q45 28, 42 32 Q48 30, 55 35Z" fill="#d97706" opacity={0.6} />
      <path d="M55 25 Q65 18, 68 22 Q62 20, 55 25Z" fill="#f59e0b" opacity={0.5} />
      <path d="M55 15 Q45 10, 43 14 Q48 12, 55 15Z" fill="#d97706" opacity={0.6} />
      {/* center acorn / harvest ornament */}
      <ellipse cx="120" cy="25" rx="8" ry="10" fill="#92400e" opacity={0.5} />
      <path d="M112 20 Q116 16, 120 15 Q124 16, 128 20" fill="#78350f" opacity={0.6} />
      <path d="M120 15 L120 8" stroke="#78350f" strokeWidth="1" opacity={0.4} />
      {/* right wheat stalk */}
      <path d="M190 50 Q185 35, 185 20 Q185 10, 188 5" stroke="#d97706" strokeWidth="1.5" fill="none" />
      <path d="M185 35 Q195 28, 198 32 Q192 30, 185 35Z" fill="#d97706" opacity={0.6} />
      <path d="M185 25 Q175 18, 172 22 Q178 20, 185 25Z" fill="#f59e0b" opacity={0.5} />
      <path d="M185 15 Q195 10, 197 14 Q192 12, 185 15Z" fill="#d97706" opacity={0.6} />
      {/* connecting vine */}
      <path
        d="M65 45 Q90 38, 120 40 Q150 38, 175 45"
        stroke="#c2410c"
        strokeWidth="1"
        fill="none"
        opacity={0.3}
      />
    </svg>
  );
}

function WheatBorder({ side }: { side: "left" | "right" }) {
  const flip = side === "right";
  return (
    <svg
      viewBox="0 0 60 400"
      style={{
        position: "absolute",
        top: 0,
        [side]: 0,
        width: "60px",
        height: "100%",
        transform: flip ? "scaleX(-1)" : undefined,
        opacity: 0.15,
        pointerEvents: "none",
      }}
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* wheat stalk main stem */}
      <path
        d="M30 0 Q25 50, 28 100 Q32 150, 27 200 Q23 250, 30 300 Q35 350, 30 400"
        stroke="#92400e"
        strokeWidth="1.5"
        fill="none"
      />
      {/* wheat grain clusters */}
      <path d="M28 60 Q15 48, 12 56 Q20 52, 28 60Z" fill="#d97706" />
      <path d="M28 60 Q15 55, 10 62 Q18 58, 28 60Z" fill="#f59e0b" opacity={0.7} />
      <path d="M27 160 Q14 148, 11 156 Q19 152, 27 160Z" fill="#d97706" />
      <path d="M27 160 Q14 155, 9 162 Q17 158, 27 160Z" fill="#f59e0b" opacity={0.7} />
      <path d="M30 260 Q17 248, 14 256 Q22 252, 30 260Z" fill="#d97706" />
      <path d="M30 260 Q17 255, 12 262 Q20 258, 30 260Z" fill="#f59e0b" opacity={0.7} />
      {/* small berries / autumn fruits */}
      <circle cx="22" cy="110" r="4" fill="#dc2626" opacity={0.35} />
      <circle cx="26" cy="210" r="3.5" fill="#c2410c" opacity={0.3} />
      <circle cx="24" cy="320" r="3" fill="#b91c1c" opacity={0.35} />
    </svg>
  );
}

function WheatStalkRow() {
  return (
    <svg
      width="100%"
      height="28"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      style={{ display: "block" }}
      fill="none"
    >
      {Array.from({ length: 30 }).map((_, i) => {
        const x = i * 40 + 20;
        return (
          <g key={i}>
            <path
              d={`M${x} 28 L${x} 8`}
              stroke="#92400e"
              strokeWidth="1"
              opacity={0.3}
            />
            <path
              d={`M${x} 12 Q${x - 5} 6, ${x - 8} 9 Q${x - 3} 8, ${x} 12Z`}
              fill="#d97706"
              opacity={0.3}
            />
            <path
              d={`M${x} 12 Q${x + 5} 6, ${x + 8} 9 Q${x + 3} 8, ${x} 12Z`}
              fill="#f59e0b"
              opacity={0.25}
            />
            <ellipse cx={x} cy={6} rx={2} ry={3} fill="#d97706" opacity={0.25} />
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- data -------------------------------------------------- */

const FEATURES = [
  {
    emoji: "\u{1F342}",
    title: "Layered Harvest",
    description: "Layer sounds like autumn leaves, building rich tapestries of ambient warmth.",
    rotation: -1.5,
    accent: "#c2410c",
  },
  {
    emoji: "\u{1F319}",
    title: "Harvest Moon Timer",
    description: "Let your soundscape fade as the harvest moon sets on the horizon.",
    rotation: 1.2,
    accent: "#d97706",
  },
  {
    emoji: "\u{1F33E}",
    title: "Granary Library",
    description: "Store your mixes like preserved autumn harvests, ready for any season.",
    rotation: -0.8,
    accent: "#b91c1c",
  },
  {
    emoji: "\u{1F341}",
    title: "Open Meadow",
    description: "Free as falling leaves. No fences, no tolls. An open autumn field.",
    rotation: 1.6,
    accent: "#ea580c",
  },
] as const;

const CATEGORIES = [
  { name: "Rainfall", emoji: "\u{1F327}\uFE0F", label: "Autumn Showers", accent: "#92400e" },
  { name: "Streams", emoji: "\u{1F30A}", label: "Brook & Creek", accent: "#c2410c" },
  { name: "Forest", emoji: "\u{1F333}", label: "Autumn Wood", accent: "#78350f" },
  { name: "Hearth", emoji: "\u{1F525}", label: "Fireside", accent: "#dc2626" },
  { name: "Wind", emoji: "\u{1F343}", label: "Autumn Gale", accent: "#d97706" },
  { name: "Melody", emoji: "\u{1F3BB}", label: "Harvest Songs", accent: "#b91c1c" },
] as const;

const MIXER_CHANNELS = [
  { emoji: "\u{1F327}\uFE0F", name: "Steady Rain", level: 70, color: "#92400e" },
  { emoji: "\u{1F525}", name: "Crackling Fire", level: 55, color: "#dc2626" },
  { emoji: "\u{1F343}", name: "Leaf Rustle", level: 40, color: "#d97706" },
  { emoji: "\u{1F3BB}", name: "Soft Cello", level: 35, color: "#b91c1c" },
] as const;

/* ---------- leaf particle data ------------------------------------ */

interface FallingLeafData {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  rotation: number;
  spinSpeed: number;
  color: string;
  shape: "maple" | "oval" | "round";
  opacity: number;
}

function generateLeaves(count: number): FallingLeafData[] {
  const colors = [
    "#dc2626", "#b91c1c", "#d97706", "#f59e0b", "#c2410c",
    "#ea580c", "#fbbf24", "#92400e", "#78350f", "#9f1239",
    "#881337", "#fcd34d", "#65a30d",
  ];
  const shapes: FallingLeafData["shape"][] = ["maple", "oval", "round"];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: 8 + Math.random() * 18,
    delay: Math.random() * 15,
    duration: 10 + Math.random() * 12,
    drift: -80 + Math.random() * 160,
    rotation: Math.random() * 360,
    spinSpeed: 3 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
    opacity: 0.25 + Math.random() * 0.45,
  }));
}

const FALLING_LEAVES = generateLeaves(24);

/* ---------- leaf pile shapes -------------------------------------- */

interface LeafPileItem {
  x: number;
  y: number;
  size: number;
  rotation: number;
  color: string;
  shape: "maple" | "oval" | "round";
}

function generateLeafPile(count: number): LeafPileItem[] {
  const colors = [
    "#dc2626", "#b91c1c", "#d97706", "#f59e0b", "#c2410c",
    "#ea580c", "#fbbf24", "#92400e", "#78350f",
  ];
  const shapes: LeafPileItem["shape"][] = ["maple", "oval", "round"];
  return Array.from({ length: count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 40 + 60,
    size: 10 + Math.random() * 22,
    rotation: Math.random() * 360,
    color: colors[Math.floor(Math.random() * colors.length)],
    shape: shapes[Math.floor(Math.random() * shapes.length)],
  }));
}

const LEAF_PILE = generateLeafPile(35);

/* ---------- keyframes CSS ----------------------------------------- */

const KEYFRAMES_CSS = `
  @keyframes autumnFadeIn {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  @keyframes leafFall {
    0% {
      transform: translateY(-60px) translateX(0px) rotate(var(--leaf-start-rotation));
      opacity: 0;
    }
    5% {
      opacity: var(--leaf-opacity);
    }
    50% {
      transform: translateY(calc(50vh)) translateX(calc(var(--leaf-drift) * 0.6)) rotate(calc(var(--leaf-start-rotation) + 180deg));
    }
    95% {
      opacity: var(--leaf-opacity);
    }
    100% {
      transform: translateY(calc(100vh + 40px)) translateX(var(--leaf-drift)) rotate(calc(var(--leaf-start-rotation) + 360deg));
      opacity: 0;
    }
  }

  @keyframes autumnGlow {
    0%, 100% { opacity: 0.25; transform: scale(1); }
    50%      { opacity: 0.4; transform: scale(1.08); }
  }

  @keyframes watercolorPulseAutumn {
    0%, 100% { opacity: 0.2; transform: scale(1); }
    50%      { opacity: 0.32; transform: scale(1.06); }
  }

  @keyframes gentleFloat {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(-8px); }
  }

  @keyframes heroEntranceAutumn {
    from { opacity: 0; transform: translateY(40px) scale(0.97); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }

  @keyframes windLine {
    0%   { transform: translateX(-100%) scaleX(0); opacity: 0; }
    20%  { opacity: 0.15; }
    50%  { transform: translateX(50%) scaleX(1); opacity: 0.08; }
    100% { transform: translateX(200%) scaleX(0); opacity: 0; }
  }

  @keyframes leafSway {
    0%, 100% { transform: rotate(0deg); }
    25%      { transform: rotate(4deg); }
    75%      { transform: rotate(-4deg); }
  }

  @keyframes leafSwayReverse {
    0%, 100% { transform: rotate(0deg); }
    25%      { transform: rotate(-3deg); }
    75%      { transform: rotate(3deg); }
  }

  @keyframes hearthGlow {
    0%, 100% { box-shadow: 0 0 60px rgba(251,191,36,0.08), 0 0 120px rgba(217,119,6,0.04); }
    50%      { box-shadow: 0 0 80px rgba(251,191,36,0.14), 0 0 160px rgba(217,119,6,0.07); }
  }

  @keyframes grainSway {
    0%, 100% { transform: rotate(-1deg); }
    50%      { transform: rotate(1deg); }
  }
`;

/* paper grain with warm autumn tone */
const PARCHMENT_GRAIN: CSSProperties = {
  backgroundImage: `
    radial-gradient(circle at 20% 30%, rgba(120,53,15,0.03) 1px, transparent 1px),
    radial-gradient(circle at 60% 70%, rgba(120,53,15,0.025) 1px, transparent 1px),
    radial-gradient(circle at 80% 20%, rgba(120,53,15,0.02) 1px, transparent 1px),
    radial-gradient(circle at 40% 80%, rgba(120,53,15,0.03) 1px, transparent 1px),
    radial-gradient(circle at 10% 60%, rgba(120,53,15,0.02) 1px, transparent 1px)
  `,
  backgroundSize: "4px 4px, 6px 6px, 5px 5px, 7px 7px, 3px 3px",
};

/* ================================================================== */
/*  AutumnHarvest Component                                            */
/* ================================================================== */

export function AutumnHarvest() {
  const [scrollY, setScrollY] = useState(0);
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  /* parallax scroll listener */
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* hero entrance delay */
  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#faf5ef",
        overflowX: "hidden",
        fontFamily: "'Lora', serif",
        color: "#3d2207",
        ...PARCHMENT_GRAIN,
      }}
    >
      <style>{KEYFRAMES_CSS}</style>

      {/* ── Navigation Bar ────────────────────────────────────── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          background: "rgba(250,245,239,0.88)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(120,53,15,0.08)",
          padding: "0 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: "64px",
          }}
        >
          {/* logo */}
          <a
            href="#top"
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: "italic",
              fontSize: "1.5rem",
              fontWeight: 600,
              color: "#78350f",
              textDecoration: "none",
              letterSpacing: "-0.02em",
            }}
          >
            Ambientify
          </a>

          {/* nav links */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "32px",
            }}
          >
            <div className="hidden md:flex" style={{ gap: "28px", display: "flex" }}>
              {["Orchard", "Harvest", "Hearth"].map((label) => (
                <a
                  key={label}
                  href={`#${label.toLowerCase()}`}
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: "0.9rem",
                    color: "#5c3d1e",
                    textDecoration: "none",
                    letterSpacing: "0.03em",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#c2410c")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#5c3d1e")}
                >
                  {label}
                </a>
              ))}
            </div>
            <a
              href="/app"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 20px",
                background: "#c2410c",
                color: "#faf5ef",
                borderRadius: "999px",
                fontSize: "0.85rem",
                fontFamily: "'Lora', serif",
                textDecoration: "none",
                fontWeight: 500,
                transition: "background 0.3s, transform 0.3s",
                letterSpacing: "0.02em",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#9a3412";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#c2410c";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <MapleLeafIcon size={14} color="#faf5ef" />
              Enter the Garden
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ──────────────────────────────────────── */}
      <section
        id="top"
        ref={heroRef}
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          padding: "120px 24px 80px",
          overflow: "hidden",
        }}
      >
        {/* golden afternoon sunlight — upper left radial glow */}
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "-10%",
            width: "700px",
            height: "700px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(251,191,36,0.18) 0%, rgba(252,211,77,0.08) 35%, transparent 70%)",
            filter: "blur(40px)",
            animation: "autumnGlow 10s ease-in-out infinite",
            pointerEvents: "none",
          }}
        />

        {/* autumn watercolor wash — crimson */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "-5%",
            width: "500px",
            height: "500px",
            borderRadius: "60% 40% 50% 45%",
            background: "radial-gradient(ellipse, rgba(220,38,38,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
            animation: "watercolorPulseAutumn 12s ease-in-out infinite",
            pointerEvents: "none",
            transform: `translateY(${scrollY * 0.05}px)`,
          }}
        />
        {/* autumn watercolor wash — amber */}
        <div
          style={{
            position: "absolute",
            top: "25%",
            right: "-8%",
            width: "450px",
            height: "450px",
            borderRadius: "45% 55% 40% 60%",
            background: "radial-gradient(ellipse, rgba(217,119,6,0.18) 0%, transparent 70%)",
            filter: "blur(55px)",
            animation: "watercolorPulseAutumn 15s ease-in-out infinite 3s",
            pointerEvents: "none",
            transform: `translateY(${scrollY * 0.03}px)`,
          }}
        />
        {/* autumn watercolor wash — burnt orange */}
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "30%",
            width: "400px",
            height: "400px",
            borderRadius: "50% 45% 55% 40%",
            background: "radial-gradient(ellipse, rgba(194,65,12,0.1) 0%, transparent 70%)",
            filter: "blur(50px)",
            animation: "watercolorPulseAutumn 18s ease-in-out infinite 6s",
            pointerEvents: "none",
          }}
        />
        {/* autumn watercolor wash — golden */}
        <div
          style={{
            position: "absolute",
            top: "5%",
            right: "20%",
            width: "300px",
            height: "300px",
            borderRadius: "55% 40% 50% 45%",
            background: "radial-gradient(ellipse, rgba(251,191,36,0.12) 0%, transparent 70%)",
            filter: "blur(45px)",
            animation: "watercolorPulseAutumn 14s ease-in-out infinite 2s",
            pointerEvents: "none",
          }}
        />

        {/* wind effect — diagonal lines suggesting autumn breeze */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={`wind-${i}`}
            style={{
              position: "absolute",
              top: `${15 + i * 12}%`,
              left: 0,
              right: 0,
              height: "1px",
              background: "linear-gradient(135deg, transparent 0%, rgba(217,119,6,0.12) 30%, rgba(194,65,12,0.08) 60%, transparent 100%)",
              animation: `windLine ${8 + i * 2}s linear infinite ${i * 1.5}s`,
              pointerEvents: "none",
              transform: "rotate(-8deg)",
            }}
          />
        ))}

        {/* falling leaves animation */}
        {FALLING_LEAVES.map((leaf) => (
          <div
            key={leaf.id}
            style={{
              position: "absolute",
              top: "-40px",
              left: leaf.left,
              width: `${leaf.size}px`,
              height: `${leaf.size}px`,
              pointerEvents: "none",
              zIndex: 1,
              ["--leaf-drift" as string]: `${leaf.drift}px`,
              ["--leaf-start-rotation" as string]: `${leaf.rotation}deg`,
              ["--leaf-opacity" as string]: leaf.opacity,
              animation: `leafFall ${leaf.duration}s ease-in-out ${leaf.delay}s infinite`,
              opacity: 0,
            }}
          >
            {leaf.shape === "maple" ? (
              <svg width={leaf.size} height={leaf.size} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
                  fill={leaf.color}
                />
              </svg>
            ) : leaf.shape === "oval" ? (
              <div
                style={{
                  width: "100%",
                  height: "60%",
                  marginTop: "20%",
                  borderRadius: "50%",
                  background: leaf.color,
                  transform: `rotate(${leaf.rotation}deg)`,
                }}
              />
            ) : (
              <div
                style={{
                  width: "80%",
                  height: "80%",
                  marginTop: "10%",
                  marginLeft: "10%",
                  borderRadius: "50% 0 50% 0",
                  background: leaf.color,
                  transform: `rotate(${45 + leaf.rotation}deg)`,
                }}
              />
            )}
          </div>
        ))}

        {/* decorative autumn branches — left */}
        <div
          style={{
            position: "absolute",
            left: "4%",
            top: "12%",
            animation: "leafSway 8s ease-in-out infinite",
            transformOrigin: "bottom center",
            opacity: 0.35,
          }}
        >
          <svg width="50" height="140" viewBox="0 0 50 140" fill="none">
            <path d="M25 140 Q20 100, 22 60 Q24 30, 20 0" stroke="#78350f" strokeWidth="2" />
            <path d="M22 100 Q10 85, 6 94 Q14 90, 22 100Z" fill="#dc2626" opacity={0.7} />
            <path d="M23 70 Q35 55, 40 65 Q32 60, 23 70Z" fill="#d97706" opacity={0.7} />
            <path d="M21 40 Q8 30, 5 40 Q12 36, 21 40Z" fill="#f59e0b" opacity={0.6} />
            <circle cx="10" cy="88" r="3" fill="#c2410c" opacity={0.5} />
          </svg>
        </div>
        {/* decorative autumn branches — right */}
        <div
          style={{
            position: "absolute",
            right: "4%",
            top: "18%",
            animation: "leafSwayReverse 9s ease-in-out infinite",
            transformOrigin: "bottom center",
            opacity: 0.35,
          }}
        >
          <svg width="50" height="140" viewBox="0 0 50 140" fill="none">
            <path d="M25 140 Q30 100, 28 60 Q26 30, 30 0" stroke="#78350f" strokeWidth="2" />
            <path d="M28 100 Q40 85, 44 94 Q36 90, 28 100Z" fill="#b91c1c" opacity={0.7} />
            <path d="M27 70 Q15 55, 10 65 Q18 60, 27 70Z" fill="#ea580c" opacity={0.7} />
            <path d="M29 40 Q42 30, 45 40 Q38 36, 29 40Z" fill="#fbbf24" opacity={0.6} />
            <circle cx="40" cy="88" r="3" fill="#d97706" opacity={0.5} />
          </svg>
        </div>

        {/* harvest decorations — subtle pumpkin, left side */}
        <div
          style={{
            position: "absolute",
            bottom: "18%",
            left: "8%",
            opacity: 0.12,
            animation: "gentleFloat 10s ease-in-out infinite 2s",
            pointerEvents: "none",
          }}
        >
          <svg width="60" height="55" viewBox="0 0 60 55" fill="none">
            <ellipse cx="20" cy="35" rx="14" ry="16" fill="#ea580c" />
            <ellipse cx="35" cy="35" rx="14" ry="16" fill="#c2410c" />
            <ellipse cx="27" cy="35" rx="10" ry="17" fill="#ea580c" />
            <path d="M27 18 Q30 8, 27 3 Q24 8, 27 18Z" fill="#65a30d" />
          </svg>
        </div>
        {/* harvest decoration — subtle gourd, right side */}
        <div
          style={{
            position: "absolute",
            bottom: "22%",
            right: "10%",
            opacity: 0.1,
            animation: "gentleFloat 12s ease-in-out infinite 4s",
            pointerEvents: "none",
          }}
        >
          <svg width="40" height="55" viewBox="0 0 40 55" fill="none">
            <ellipse cx="20" cy="40" rx="12" ry="14" fill="#d97706" />
            <ellipse cx="20" cy="22" rx="8" ry="10" fill="#f59e0b" />
            <path d="M20 12 Q22 5, 20 2" stroke="#78350f" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        {/* hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            textAlign: "center",
            maxWidth: "760px",
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
            transition: "opacity 1.2s cubic-bezier(.22,.61,.36,1), transform 1.2s cubic-bezier(.22,.61,.36,1)",
          }}
        >
          {/* autumn flourish */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
            <AutumnFlourish
              style={{
                animation: "gentleFloat 6s ease-in-out infinite",
              }}
            />
          </div>

          <p
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "1rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#c2410c",
              marginBottom: "12px",
              fontWeight: 500,
            }}
          >
            Gather The
          </p>

          <h1
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "clamp(2.8rem, 7vw, 5.2rem)",
              fontWeight: 700,
              color: "#78350f",
              lineHeight: 1.06,
              marginBottom: "28px",
              letterSpacing: "-0.03em",
            }}
          >
            {/* decorative drop cap */}
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontStyle: "italic",
                fontSize: "1.25em",
                color: "#c2410c",
                lineHeight: 1,
              }}
            >
              G
            </span>
            olden
            <br />
            Sounds
          </h1>

          {/* pull quote — editorial magazine feel */}
          <div
            style={{
              borderLeft: "3px solid #d97706",
              borderRight: "3px solid #d97706",
              padding: "16px 28px",
              margin: "0 auto 36px",
              maxWidth: "520px",
            }}
          >
            <p
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "clamp(1rem, 2.2vw, 1.15rem)",
                fontStyle: "italic",
                color: "#5c3d1e",
                lineHeight: 1.75,
                opacity: 0.85,
              }}
            >
              Harvest the richest ambient sounds of autumn — crackling hearths,
              rustling leaves, and gentle rain on old windows — woven into your
              personal sanctuary of warmth.
            </p>
          </div>

          <a
            href="/app"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "14px 36px",
              background: "linear-gradient(135deg, #c2410c, #d97706)",
              color: "#fef3c7",
              borderRadius: "999px",
              fontSize: "1.05rem",
              fontFamily: "'Lora', serif",
              textDecoration: "none",
              fontWeight: 500,
              boxShadow: "0 4px 20px rgba(194,65,12,0.25), 0 0 60px rgba(251,191,36,0.08)",
              transition: "background 0.3s, transform 0.3s, box-shadow 0.3s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #9a3412, #b45309)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 28px rgba(194,65,12,0.35), 0 0 80px rgba(251,191,36,0.12)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #c2410c, #d97706)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 20px rgba(194,65,12,0.25), 0 0 60px rgba(251,191,36,0.08)";
            }}
          >
            <MapleLeafIcon size={18} color="#fef3c7" />
            Gather Your First Sound
          </a>

          <p
            style={{
              marginTop: "20px",
              fontSize: "0.82rem",
              color: "#d97706",
              fontStyle: "italic",
              letterSpacing: "0.04em",
            }}
          >
            Free as the autumn wind
          </p>
        </div>

        {/* leaf pile at bottom of hero */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "120px",
            pointerEvents: "none",
            overflow: "hidden",
          }}
        >
          {/* ground gradient */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "60px",
              background: "linear-gradient(180deg, transparent, rgba(120,53,15,0.04) 40%, rgba(146,64,14,0.06))",
            }}
          />
          {/* scattered leaf shapes */}
          <svg
            width="100%"
            height="120"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            style={{ position: "absolute", bottom: 0, left: 0 }}
            fill="none"
          >
            {LEAF_PILE.map((leaf, i) => {
              const cx = (leaf.x / 100) * 1200;
              const cy = leaf.y * 1.2;
              if (leaf.shape === "maple") {
                return (
                  <g key={i} transform={`translate(${cx},${cy}) rotate(${leaf.rotation}) scale(${leaf.size / 20})`}>
                    <path
                      d="M0 -5C0 -5 -2 -1 -3 0C-4 1 -5 1 -5 1L-2 3C-2 3 -3 3.5 -4 4L-1 5C-1 5 -1.5 6 -2 7L0 6L2 7C1.5 6 1 5 1 5L4 4C3 3.5 2 3 2 3L5 1C5 1 4 1 3 0C2 -1 0 -5 0 -5Z"
                      fill={leaf.color}
                      opacity={0.5}
                    />
                  </g>
                );
              } else if (leaf.shape === "oval") {
                return (
                  <ellipse
                    key={i}
                    cx={cx}
                    cy={cy}
                    rx={leaf.size * 0.4}
                    ry={leaf.size * 0.25}
                    fill={leaf.color}
                    opacity={0.4}
                    transform={`rotate(${leaf.rotation},${cx},${cy})`}
                  />
                );
              } else {
                return (
                  <rect
                    key={i}
                    x={cx - leaf.size * 0.25}
                    y={cy - leaf.size * 0.25}
                    width={leaf.size * 0.5}
                    height={leaf.size * 0.5}
                    rx={leaf.size * 0.15}
                    fill={leaf.color}
                    opacity={0.35}
                    transform={`rotate(${leaf.rotation},${cx},${cy})`}
                  />
                );
              }
            })}
          </svg>
        </div>

        {/* scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "32px",
            left: "50%",
            transform: "translateX(-50%)",
            animation: "gentleFloat 3s ease-in-out infinite",
            opacity: 0.4,
            zIndex: 3,
          }}
        >
          <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
            <rect x="4" y="0" width="16" height="28" rx="8" stroke="#78350f" strokeWidth="1.5" />
            <circle cx="12" cy="10" r="2" fill="#c2410c">
              <animate attributeName="cy" values="10;18;10" dur="2s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      </section>

      {/* ── Features Section: "Harvest Gifts" ──────────────────── */}
      <section
        id="orchard"
        style={{
          position: "relative",
          padding: "100px 24px 120px",
          background: "linear-gradient(180deg, #faf5ef 0%, #f5ede0 50%, #efe5d5 100%)",
          ...PARCHMENT_GRAIN,
        }}
      >
        <WheatBorder side="left" />
        <WheatBorder side="right" />

        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <RevealSection style={{ textAlign: "center", marginBottom: "64px" }}>
            <p
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#d97706",
                marginBottom: "12px",
              }}
            >
              Discover
            </p>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 600,
                color: "#78350f",
                letterSpacing: "-0.02em",
              }}
            >
              Harvest Gifts
            </h2>
            <div
              style={{
                width: "60px",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #d97706, transparent)",
                margin: "20px auto 0",
              }}
            />
            <p
              style={{
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
                fontSize: "1rem",
                color: "#92400e",
                marginTop: "16px",
                opacity: 0.7,
                letterSpacing: "0.02em",
              }}
            >
              Each feature, a gift from the autumn garden
            </p>
          </RevealSection>

          {/* feature cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "32px",
              maxWidth: "1000px",
              margin: "0 auto",
            }}
          >
            {FEATURES.map((feature, i) => (
              <RevealSection key={feature.title} delay={i * 120}>
                <FeatureCard
                  emoji={feature.emoji}
                  title={feature.title}
                  description={feature.description}
                  rotation={feature.rotation}
                  accent={feature.accent}
                />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sound Categories Section: "The Orchard" ────────────── */}
      <section
        id="harvest"
        style={{
          position: "relative",
          padding: "100px 24px 120px",
          background: "#faf5ef",
          ...PARCHMENT_GRAIN,
        }}
      >
        {/* decorative leaf accents — top corners */}
        <div
          style={{
            position: "absolute",
            top: "32px",
            left: "32px",
            opacity: 0.12,
            animation: "leafSway 7s ease-in-out infinite",
            transformOrigin: "bottom right",
            pointerEvents: "none",
          }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M80 80 Q40 60, 20 40 Q5 20, 0 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
            <path d="M50 60 Q35 50, 30 55 Q40 52, 50 60Z" fill="#dc2626" />
            <path d="M30 40 Q18 32, 15 38 Q22 36, 30 40Z" fill="#d97706" />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            top: "32px",
            right: "32px",
            opacity: 0.12,
            animation: "leafSwayReverse 8s ease-in-out infinite",
            transformOrigin: "bottom left",
            pointerEvents: "none",
            transform: "scaleX(-1)",
          }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
            <path d="M80 80 Q40 60, 20 40 Q5 20, 0 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
            <path d="M50 60 Q35 50, 30 55 Q40 52, 50 60Z" fill="#ea580c" />
            <path d="M30 40 Q18 32, 15 38 Q22 36, 30 40Z" fill="#f59e0b" />
          </svg>
        </div>

        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <RevealSection style={{ textAlign: "center", marginBottom: "64px" }}>
            <p
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#d97706",
                marginBottom: "12px",
              }}
            >
              Browse
            </p>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 600,
                color: "#78350f",
                letterSpacing: "-0.02em",
              }}
            >
              The Orchard
            </h2>
            <div
              style={{
                width: "60px",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #d97706, transparent)",
                margin: "20px auto 0",
              }}
            />
          </RevealSection>

          {/* category cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {CATEGORIES.map((cat, i) => (
              <RevealSection key={cat.name} delay={i * 100}>
                <CategoryCard
                  emoji={cat.emoji}
                  name={cat.name}
                  label={cat.label}
                  accent={cat.accent}
                />
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mixer Preview Section: "The Hearth" ───────────────── */}
      <section
        id="hearth"
        style={{
          position: "relative",
          padding: "100px 24px 120px",
          background: "linear-gradient(180deg, #f5ede0 0%, #efe5d5 40%, #f5ede0 100%)",
          ...PARCHMENT_GRAIN,
          overflow: "hidden",
        }}
      >
        {/* warm hearth glow behind mixer */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "800px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(ellipse, rgba(251,191,36,0.1) 0%, rgba(217,119,6,0.05) 40%, transparent 70%)",
            filter: "blur(40px)",
            pointerEvents: "none",
            animation: "autumnGlow 14s ease-in-out infinite",
          }}
        />

        {/* decorative leaves around mixer */}
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "8%",
            animation: "leafSway 9s ease-in-out infinite",
            transformOrigin: "bottom center",
            opacity: 0.15,
            pointerEvents: "none",
          }}
        >
          <svg width="35" height="45" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#dc2626"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            top: "25%",
            right: "10%",
            animation: "leafSwayReverse 11s ease-in-out infinite 2s",
            transformOrigin: "bottom center",
            opacity: 0.15,
            pointerEvents: "none",
          }}
        >
          <svg width="30" height="40" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#d97706"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "20%",
            left: "12%",
            animation: "leafSway 10s ease-in-out infinite 1s",
            transformOrigin: "top center",
            opacity: 0.12,
            pointerEvents: "none",
          }}
        >
          <svg width="28" height="35" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#f59e0b"
            />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "18%",
            right: "8%",
            animation: "leafSwayReverse 8s ease-in-out infinite 3s",
            transformOrigin: "top center",
            opacity: 0.12,
            pointerEvents: "none",
          }}
        >
          <svg width="32" height="42" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#ea580c"
            />
          </svg>
        </div>

        <div style={{ maxWidth: "700px", margin: "0 auto", position: "relative", zIndex: 2 }}>
          <RevealSection style={{ textAlign: "center", marginBottom: "48px" }}>
            <p
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.8rem",
                textTransform: "uppercase",
                letterSpacing: "0.2em",
                color: "#d97706",
                marginBottom: "12px",
              }}
            >
              Preview
            </p>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 600,
                color: "#78350f",
                letterSpacing: "-0.02em",
              }}
            >
              The Hearth
            </h2>
            <div
              style={{
                width: "60px",
                height: "2px",
                background: "linear-gradient(90deg, transparent, #d97706, transparent)",
                margin: "20px auto 0",
              }}
            />
          </RevealSection>

          <RevealSection delay={200}>
            <MixerPreview />
          </RevealSection>
        </div>
      </section>

      {/* ── CTA Section ───────────────────────────────────────── */}
      <section
        style={{
          position: "relative",
          padding: "120px 24px",
          background: "#faf5ef",
          textAlign: "center",
          ...PARCHMENT_GRAIN,
          overflow: "hidden",
        }}
      >
        {/* warm golden glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />

        {/* scattered decorative leaves */}
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "15%",
            opacity: 0.08,
            animation: "leafSway 7s ease-in-out infinite",
            pointerEvents: "none",
          }}
        >
          <MapleLeafIcon size={40} color="#dc2626" />
        </div>
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "18%",
            opacity: 0.08,
            animation: "leafSwayReverse 9s ease-in-out infinite 1s",
            pointerEvents: "none",
          }}
        >
          <MapleLeafIcon size={35} color="#d97706" />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "15%",
            left: "20%",
            opacity: 0.06,
            animation: "leafSway 10s ease-in-out infinite 3s",
            pointerEvents: "none",
          }}
        >
          <MapleLeafIcon size={45} color="#f59e0b" />
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "25%",
            right: "12%",
            opacity: 0.07,
            animation: "leafSwayReverse 8s ease-in-out infinite 2s",
            pointerEvents: "none",
          }}
        >
          <MapleLeafIcon size={38} color="#ea580c" />
        </div>

        {/* harvest abundance decorations */}
        <div
          style={{
            position: "absolute",
            bottom: "8%",
            left: "5%",
            opacity: 0.06,
            pointerEvents: "none",
          }}
        >
          <svg width="80" height="70" viewBox="0 0 80 70" fill="none">
            <ellipse cx="25" cy="45" rx="18" ry="20" fill="#ea580c" />
            <ellipse cx="50" cy="45" rx="18" ry="20" fill="#c2410c" />
            <ellipse cx="37" cy="45" rx="12" ry="22" fill="#ea580c" />
            <path d="M37 22 Q42 10, 37 3 Q32 10, 37 22Z" fill="#65a30d" />
          </svg>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "6%",
            opacity: 0.06,
            pointerEvents: "none",
          }}
        >
          <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
            {/* wheat sheaf */}
            <path d="M30 78 L30 25" stroke="#92400e" strokeWidth="2" />
            <path d="M25 78 L28 30" stroke="#92400e" strokeWidth="1.5" />
            <path d="M35 78 L32 30" stroke="#92400e" strokeWidth="1.5" />
            <ellipse cx="30" cy="20" rx={4} ry={8} fill="#d97706" />
            <ellipse cx="24" cy="25" rx={3} ry={7} fill="#f59e0b" transform="rotate(-15,24,25)" />
            <ellipse cx="36" cy="25" rx={3} ry={7} fill="#f59e0b" transform="rotate(15,36,25)" />
            <path d="M22 55 Q30 50, 38 55" stroke="#d97706" strokeWidth="1.5" fill="none" />
          </svg>
        </div>

        <RevealSection style={{ position: "relative", zIndex: 2 }}>
          <AutumnFlourish
            style={{
              margin: "0 auto 32px",
              animation: "gentleFloat 6s ease-in-out infinite",
            }}
          />

          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontStyle: "italic",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 600,
              color: "#78350f",
              marginBottom: "20px",
              letterSpacing: "-0.02em",
            }}
          >
            Gather Your Sounds
          </h2>

          <p
            style={{
              fontFamily: "'Lora', serif",
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              color: "#5c3d1e",
              maxWidth: "500px",
              margin: "0 auto 16px",
              lineHeight: 1.7,
              opacity: 0.85,
            }}
          >
            The harvest is abundant and the hearth is warm.
          </p>
          <p
            style={{
              fontFamily: "'Lora', serif",
              fontStyle: "italic",
              fontSize: "clamp(0.92rem, 1.8vw, 1.05rem)",
              color: "#92400e",
              maxWidth: "480px",
              margin: "0 auto 40px",
              lineHeight: 1.7,
              opacity: 0.7,
            }}
          >
            Begin layering your autumn soundscape today.
          </p>

          <a
            href="/app"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "16px 40px",
              background: "linear-gradient(135deg, #c2410c, #d97706)",
              color: "#fef3c7",
              borderRadius: "999px",
              fontSize: "1.1rem",
              fontFamily: "'Lora', serif",
              textDecoration: "none",
              fontWeight: 500,
              boxShadow: "0 4px 24px rgba(194,65,12,0.25), 0 0 60px rgba(251,191,36,0.06)",
              transition: "background 0.3s, transform 0.3s, box-shadow 0.3s",
              letterSpacing: "0.02em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #9a3412, #b45309)";
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 6px 30px rgba(194,65,12,0.35), 0 0 80px rgba(251,191,36,0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "linear-gradient(135deg, #c2410c, #d97706)";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 24px rgba(194,65,12,0.25), 0 0 60px rgba(251,191,36,0.06)";
            }}
          >
            <MapleLeafIcon size={18} color="#fef3c7" />
            Begin Gathering
          </a>
        </RevealSection>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer
        style={{
          position: "relative",
          padding: "60px 24px 48px",
          background: "#f5ede0",
          textAlign: "center",
          ...PARCHMENT_GRAIN,
        }}
      >
        {/* wheat stalk border at top */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            overflow: "hidden",
          }}
        >
          <WheatStalkRow />
        </div>

        {/* decorative leaf row */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "12px",
            marginBottom: "24px",
            opacity: 0.35,
          }}
        >
          {[
            { color: "#dc2626", rot: -15 },
            { color: "#d97706", rot: 10 },
            { color: "#c2410c", rot: -5 },
            { color: "#f59e0b", rot: 20 },
            { color: "#b91c1c", rot: -10 },
            { color: "#ea580c", rot: 8 },
            { color: "#fbbf24", rot: -18 },
          ].map((leaf, idx) => (
            <svg
              key={idx}
              width="16"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              style={{ transform: `rotate(${leaf.rot}deg)` }}
            >
              <path
                d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
                fill={leaf.color}
              />
            </svg>
          ))}
        </div>

        <p
          style={{
            fontFamily: "'Fraunces', serif",
            fontStyle: "italic",
            fontSize: "1.4rem",
            fontWeight: 600,
            color: "#78350f",
            marginBottom: "8px",
            letterSpacing: "-0.02em",
          }}
        >
          Ambientify
        </p>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.9rem",
            color: "#92400e",
            fontStyle: "italic",
            marginBottom: "24px",
            opacity: 0.7,
          }}
        >
          Where sound ripens into gold.
        </p>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.78rem",
            color: "#d97706",
            letterSpacing: "0.04em",
          }}
        >
          &copy; 2026 Ambientify
        </p>
      </footer>
    </div>
  );
}

/* ================================================================== */
/*  Sub-components                                                     */
/* ================================================================== */

/* ---------- Feature Card (vintage botanical / pressed-leaf) -------- */

function FeatureCard({
  emoji,
  title,
  description,
  rotation,
  accent,
}: {
  emoji: string;
  title: string;
  description: string;
  rotation: number;
  accent: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "rgba(255,253,248,0.98)"
          : "rgba(255,253,248,0.85)",
        border: `1px solid ${hovered ? `${accent}33` : "rgba(120,53,15,0.1)"}`,
        borderRadius: "12px",
        padding: "36px 28px 32px",
        transform: hovered
          ? "rotate(0deg) translateY(-6px)"
          : `rotate(${rotation}deg)`,
        transition: "transform 0.4s cubic-bezier(.22,.61,.36,1), box-shadow 0.4s, background 0.3s, border-color 0.3s",
        boxShadow: hovered
          ? `0 12px 40px rgba(120,53,15,0.08), 0 0 0 1px ${accent}11`
          : "0 2px 12px rgba(120,53,15,0.04)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* pressed-leaf corner decoration — top right */}
      <div
        style={{
          position: "absolute",
          top: "8px",
          right: "12px",
          width: "30px",
          height: "30px",
          borderRadius: "0 12px 0 0",
          borderTop: `1px solid ${accent}22`,
          borderRight: `1px solid ${accent}22`,
        }}
      />
      {/* pressed-leaf corner decoration — bottom left */}
      <div
        style={{
          position: "absolute",
          bottom: "8px",
          left: "12px",
          width: "30px",
          height: "30px",
          borderRadius: "0 0 0 12px",
          borderBottom: `1px solid ${accent}22`,
          borderLeft: `1px solid ${accent}22`,
        }}
      />

      {/* subtle autumn watercolor wash on card */}
      <div
        style={{
          position: "absolute",
          top: "-20px",
          right: "-20px",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}08 0%, transparent 70%)`,
          pointerEvents: "none",
        }}
      />

      <div style={{ fontSize: "2.2rem", marginBottom: "16px" }}>{emoji}</div>
      <h3
        style={{
          fontFamily: "'Fraunces', serif",
          fontSize: "1.25rem",
          fontWeight: 600,
          color: "#78350f",
          marginBottom: "10px",
          letterSpacing: "-0.01em",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: "'Lora', serif",
          fontSize: "0.92rem",
          fontStyle: "italic",
          color: "#5c3d1e",
          lineHeight: 1.6,
          opacity: 0.8,
        }}
      >
        {description}
      </p>

      {/* tiny harvest motif at bottom */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "16px",
          opacity: 0.2,
        }}
      >
        <svg width="40" height="8" viewBox="0 0 40 8" fill="none">
          <path d="M0 4 Q10 0, 20 4 Q30 8, 40 4" stroke={accent} strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}

/* ---------- Category Card (autumn specimen label) ------------------- */

function CategoryCard({
  emoji,
  name,
  label,
  accent,
}: {
  emoji: string;
  name: string;
  label: string;
  accent: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        background: hovered ? "rgba(255,253,248,0.98)" : "rgba(255,253,248,0.8)",
        borderRadius: "10px",
        padding: "20px 24px",
        border: "1px solid rgba(120,53,15,0.08)",
        borderLeft: `4px solid ${accent}`,
        transition: "transform 0.3s, box-shadow 0.3s, background 0.3s",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 8px 28px rgba(120,53,15,0.08)"
          : "0 1px 6px rgba(120,53,15,0.03)",
        cursor: "default",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* subtle leaf decoration on right */}
      <div
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          opacity: hovered ? 0.1 : 0.04,
          transition: "opacity 0.3s",
          pointerEvents: "none",
        }}
      >
        <MapleLeafIcon size={28} color={accent} />
      </div>

      <div style={{ fontSize: "1.8rem", flexShrink: 0 }}>{emoji}</div>
      <div>
        <p
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1.05rem",
            fontWeight: 600,
            color: "#3d2207",
            marginBottom: "2px",
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.82rem",
            fontStyle: "italic",
            color: "#d97706",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </p>
      </div>
    </div>
  );
}

/* ---------- Mixer Preview (Hearth cabin feel) ---------------------- */

function MixerPreview() {
  const [animatedLevels, setAnimatedLevels] = useState<number[]>([0, 0, 0, 0]);
  const containerRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          MIXER_CHANNELS.forEach((ch, i) => {
            setTimeout(() => {
              setAnimatedLevels((prev) => {
                const next = [...prev];
                next[i] = ch.level;
                return next;
              });
            }, 300 + i * 200);
          });
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        background: "rgba(255,253,248,0.9)",
        border: "1px solid rgba(120,53,15,0.1)",
        borderRadius: "16px",
        padding: "36px 32px 32px",
        position: "relative",
        boxShadow: "0 8px 40px rgba(120,53,15,0.06)",
        overflow: "hidden",
        animation: "hearthGlow 8s ease-in-out infinite",
      }}
    >
      {/* warm inner glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "120%",
          height: "120%",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,191,36,0.03) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      {/* autumn vine corner decorations */}
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        style={{ position: "absolute", top: 0, left: 0, opacity: 0.2 }}
      >
        <path d="M0 60 Q0 30, 15 15 Q30 0, 60 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
        <path d="M10 40 Q5 32, 2 36 Q6 34, 10 40Z" fill="#dc2626" />
        <path d="M30 15 Q24 8, 22 14 Q26 11, 30 15Z" fill="#d97706" />
      </svg>
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        style={{ position: "absolute", top: 0, right: 0, opacity: 0.2, transform: "scaleX(-1)" }}
      >
        <path d="M0 60 Q0 30, 15 15 Q30 0, 60 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
        <path d="M10 40 Q5 32, 2 36 Q6 34, 10 40Z" fill="#ea580c" />
        <path d="M30 15 Q24 8, 22 14 Q26 11, 30 15Z" fill="#f59e0b" />
      </svg>
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        style={{ position: "absolute", bottom: 0, left: 0, opacity: 0.2, transform: "scaleY(-1)" }}
      >
        <path d="M0 60 Q0 30, 15 15 Q30 0, 60 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
        <path d="M10 40 Q5 32, 2 36 Q6 34, 10 40Z" fill="#d97706" />
      </svg>
      <svg
        width="60"
        height="60"
        viewBox="0 0 60 60"
        fill="none"
        style={{ position: "absolute", bottom: 0, right: 0, opacity: 0.2, transform: "scale(-1,-1)" }}
      >
        <path d="M0 60 Q0 30, 15 15 Q30 0, 60 0" stroke="#92400e" strokeWidth="1.5" fill="none" />
        <path d="M10 40 Q5 32, 2 36 Q6 34, 10 40Z" fill="#b91c1c" />
      </svg>

      {/* header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          marginBottom: "32px",
          paddingBottom: "16px",
          borderBottom: "1px solid rgba(120,53,15,0.08)",
        }}
      >
        <MapleLeafIcon size={20} color="#c2410c" />
        <h3
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1.3rem",
            fontWeight: 600,
            color: "#78350f",
          }}
        >
          Autumn Evening Mix
        </h3>
        <div style={{ flex: 1 }} />
        <span
          style={{
            fontFamily: "'Lora', serif",
            fontSize: "0.75rem",
            fontStyle: "italic",
            color: "#d97706",
            letterSpacing: "0.04em",
            opacity: 0.7,
          }}
        >
          by the hearth
        </span>
      </div>

      {/* channels */}
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "28px" }}>
        {MIXER_CHANNELS.map((ch, i) => (
          <div key={ch.name}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontFamily: "'Lora', serif",
                  fontSize: "0.92rem",
                  color: "#3d2207",
                }}
              >
                <span style={{ fontSize: "1.15rem" }}>{ch.emoji}</span>
                {ch.name}
              </span>
              <span
                style={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  color: ch.color,
                }}
              >
                {animatedLevels[i]}%
              </span>
            </div>
            {/* progress bar */}
            <div
              style={{
                width: "100%",
                height: "8px",
                background: "rgba(120,53,15,0.06)",
                borderRadius: "999px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${animatedLevels[i]}%`,
                  height: "100%",
                  background: `linear-gradient(90deg, ${ch.color}88, ${ch.color})`,
                  borderRadius: "999px",
                  transition: "width 0.8s cubic-bezier(.22,.61,.36,1)",
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* master volume */}
      <div
        style={{
          paddingTop: "20px",
          borderTop: "1px solid rgba(120,53,15,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "10px",
          }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontFamily: "'Fraunces', serif",
              fontSize: "0.95rem",
              fontWeight: 600,
              color: "#78350f",
            }}
          >
            <MapleLeafIcon size={16} color="#c2410c" />
            Master Volume
          </span>
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: "0.9rem",
              fontWeight: 600,
              color: "#c2410c",
            }}
          >
            80%
          </span>
        </div>
        <div
          style={{
            width: "100%",
            height: "10px",
            background: "rgba(120,53,15,0.06)",
            borderRadius: "999px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "80%",
              height: "100%",
              background: "linear-gradient(90deg, #d97706, #c2410c)",
              borderRadius: "999px",
            }}
          />
        </div>
      </div>
    </div>
  );
}
