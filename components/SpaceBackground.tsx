/**
 * Fundo "espaço" realista e animado:
 * — céu com temperatura de cor (estrelas brancas, azuladas, quentes e violetas);
 * — estrelas brilhantes com halo e picos de difração (como em fotos de céu profundo);
 * — faixa de "via láctea" sutil atravessando a cena;
 * — 3 camadas em parallax (rolagem contínua, loop sem emenda);
 * — estrelas cadentes ocasionais;
 * — LUZ forte vinda da direita (sol logo fora do quadro), sem mostrar o sol.
 *
 * Estrelas geradas de forma determinística (seed fixa) → idêntico no SSR e no
 * cliente (sem hydration mismatch). Decorativo (aria-hidden).
 */

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Temperaturas de cor reais: branco, branco-azulado, azul, âmbar e violeta (marca). */
const PALETTE: { c: string; w: number }[] = [
  { c: "#ffffff", w: 0.42 },
  { c: "#dbe7ff", w: 0.2 },
  { c: "#bcd4ff", w: 0.12 },
  { c: "#ffeacf", w: 0.14 },
  { c: "#c4b5fd", w: 0.12 },
];

function pickColor(t: number): string {
  let acc = 0;
  for (const p of PALETTE) {
    acc += p.w;
    if (t <= acc) return p.c;
  }
  return "#ffffff";
}

interface Star {
  x: number; y: number; r: number; o: number; c: string;
  tw: number | null; halo: boolean; spike: boolean;
}

function makeLayer(
  seed: number, count: number,
  rMin: number, rMax: number,
  oMin: number, oVar: number,
  twChance: number, haloChance: number, spikeChance: number
): Star[] {
  const rng = mulberry32(seed);
  const out: Star[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: +(rng() * 1000).toFixed(1),
      y: +(rng() * 1000).toFixed(1),
      r: +(rMin + rng() * (rMax - rMin)).toFixed(2),
      o: +(oMin + rng() * oVar).toFixed(2),
      c: pickColor(rng()),
      tw: rng() < twChance ? +(3.5 + rng() * 5).toFixed(1) : null,
      halo: rng() < haloChance,
      spike: rng() < spikeChance,
    });
  }
  return out;
}

/* Poeira distante densa, camada média e estrelas próximas mais brilhantes. */
const FAR = makeLayer(11, 240, 0.2, 0.55, 0.06, 0.22, 0.05, 0, 0);
const MID = makeLayer(22, 100, 0.45, 1.0, 0.18, 0.3, 0.2, 0.12, 0);
const NEAR = makeLayer(33, 34, 0.8, 1.8, 0.4, 0.4, 0.5, 0.55, 0.14);

function Tile({ stars }: { stars: Star[] }) {
  return (
    <svg className="block h-1/2 w-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
      {stars.map((s, i) => (
        <g key={i}>
          {/* halo suave das estrelas brilhantes */}
          {s.halo && <circle cx={s.x} cy={s.y} r={s.r * 3.4} fill={s.c} opacity={s.o * 0.18} />}
          {/* picos de difração (como lentes fotografam estrelas fortes) */}
          {s.spike && (
            <g stroke={s.c} strokeWidth="0.5" opacity={s.o * 0.45} strokeLinecap="round">
              <line x1={s.x - s.r * 8} y1={s.y} x2={s.x + s.r * 8} y2={s.y} />
              <line x1={s.x} y1={s.y - s.r * 8} x2={s.x} y2={s.y + s.r * 8} />
            </g>
          )}
          <circle
            cx={s.x}
            cy={s.y}
            r={s.r}
            fill={s.c}
            opacity={s.o}
            className={s.tw ? "star-tw" : undefined}
            style={s.tw ? ({ ["--tw" as string]: `${s.tw}s`, animationDelay: `${(i % 7) * 0.7}s` } as React.CSSProperties) : undefined}
          />
        </g>
      ))}
    </svg>
  );
}

/** Camada que rola continuamente: duas cópias empilhadas movem -50% (loop sem emenda). */
function StarLayer({ stars, className }: { stars: Star[]; className: string }) {
  return (
    <div className="absolute inset-[-6%] overflow-hidden">
      <div className={`h-[200%] w-full ${className}`}>
        <Tile stars={stars} />
        <Tile stars={stars} />
      </div>
    </div>
  );
}

export function SpaceBackground() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-bg">
      {/* base do espaço profundo — violeta-azulado perto da luz, quase preto no lado oposto */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(140% 110% at 88% 30%, #1a1428 0%, #100c1a 38%, #0a0912 66%, #070609 100%)",
        }}
      />

      {/* faixa de "via láctea" atravessando em diagonal */}
      <div
        className="absolute left-[-25%] right-[-25%] top-[4%] h-[52%] rotate-[-22deg]"
        style={{
          background:
            "radial-gradient(58% 40% at 50% 50%, rgba(178,164,255,0.075), rgba(140,128,220,0.035) 52%, transparent 74%)",
          filter: "blur(28px)",
        }}
      />
      <div
        className="absolute left-[-15%] right-[-15%] top-[14%] h-[26%] rotate-[-22deg]"
        style={{
          background:
            "radial-gradient(52% 38% at 48% 50%, rgba(230,225,255,0.05), transparent 70%)",
          filter: "blur(18px)",
        }}
      />

      {/* nébulas discretas em deriva lenta */}
      <div
        className="nebula-drift absolute -top-32 left-[6%] h-[560px] w-[720px] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(closest-side, rgba(139,92,246,0.13), transparent)" }}
      />
      <div
        className="absolute bottom-[-18%] left-[30%] h-[480px] w-[560px] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(closest-side, rgba(99,80,200,0.10), transparent)" }}
      />

      {/* LUZ lateral (sol fora do quadro, à direita) */}
      <div
        className="sun-light absolute"
        style={{
          top: "22%",
          right: "-18%",
          width: "1300px",
          height: "1300px",
          background:
            "radial-gradient(closest-side, rgba(255,244,228,0.42), rgba(167,139,250,0.20) 38%, rgba(139,92,246,0.06) 62%, transparent 78%)",
        }}
      />
      <div
        className="sun-light absolute"
        style={{
          top: "28%",
          right: "-10%",
          width: "640px",
          height: "640px",
          background: "radial-gradient(closest-side, rgba(255,250,242,0.55), transparent 58%)",
        }}
      />
      {/* flare anamórfico sutil na altura da luz */}
      <div
        className="absolute right-0 top-[38%] h-[2px] w-[46%]"
        style={{
          background: "linear-gradient(to left, rgba(255,242,224,0.28), rgba(167,139,250,0.10) 55%, transparent)",
          filter: "blur(1px)",
        }}
      />

      {/* camadas de estrelas em parallax */}
      <StarLayer stars={FAR} className="layer-far" />
      <StarLayer stars={MID} className="layer-mid" />
      <StarLayer stars={NEAR} className="layer-near" />

      {/* estrelas cadentes ocasionais */}
      <span
        className="shooting-star"
        style={{ top: "16%", left: "64%", ["--ang" as string]: "158deg", ["--dur" as string]: "13s", ["--delay" as string]: "3s" } as React.CSSProperties}
      />
      <span
        className="shooting-star"
        style={{ top: "8%", left: "30%", ["--ang" as string]: "150deg", ["--dur" as string]: "19s", ["--delay" as string]: "9s" } as React.CSSProperties}
      />
      <span
        className="shooting-star"
        style={{ top: "42%", left: "78%", ["--ang" as string]: "166deg", ["--dur" as string]: "27s", ["--delay" as string]: "17s" } as React.CSSProperties}
      />

      {/* sheen direcional reforçando a direção da luz */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(255deg, rgba(255,240,224,0.06), transparent 45%)" }}
      />

      {/* vinheta — escurece o lado oposto e a base, dá profundidade e leitura */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 120% at 80% 30%, transparent 48%, rgba(0,0,0,0.55) 100%)" }}
      />
    </div>
  );
}
