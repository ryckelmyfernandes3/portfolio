/**
 * Fundo "espaço" animado: três camadas de estrelas em parallax (deriva lenta),
 * cintilação sutil e uma LUZ forte vindo da direita — como um sol logo fora do
 * quadro iluminando o espaço profundo. Sem mostrar o sol; só a luz.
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

interface Star { x: number; y: number; r: number; o: number; purple: boolean; tw: number | null; }

function makeLayer(seed: number, count: number, rMin: number, rMax: number, oMin: number, twChance: number, purpleChance: number): Star[] {
  const rng = mulberry32(seed);
  const out: Star[] = [];
  for (let i = 0; i < count; i++) {
    out.push({
      x: +(rng() * 1000).toFixed(1),
      y: +(rng() * 1000).toFixed(1),
      r: +(rMin + rng() * (rMax - rMin)).toFixed(2),
      o: +(oMin + rng() * 0.35).toFixed(2),
      purple: rng() < purpleChance,
      tw: rng() < twChance ? +(4 + rng() * 5).toFixed(1) : null,
    });
  }
  return out;
}

const FAR = makeLayer(11, 90, 0.3, 0.7, 0.1, 0.15, 0.05);
const MID = makeLayer(22, 52, 0.5, 1.0, 0.22, 0.3, 0.12);
const NEAR = makeLayer(33, 22, 0.8, 1.7, 0.45, 0.5, 0.45);

function Tile({ stars }: { stars: Star[] }) {
  return (
    <svg className="block h-1/2 w-full" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
      {stars.map((s, i) => (
        <circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={s.r}
          fill={s.purple ? "#c4b5fd" : "#ffffff"}
          opacity={s.o}
          className={s.tw ? "star-tw" : undefined}
          style={s.tw ? ({ ["--tw" as string]: `${s.tw}s`, animationDelay: `${(i % 7) * 0.7}s` } as React.CSSProperties) : undefined}
        />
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
      {/* base do espaço profundo — mais escuro à esquerda, oposto à luz */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(140% 110% at 88% 32%, #16121f 0%, #0c0a12 42%, #09090b 72%)" }}
      />

      {/* LUZ lateral (sol fora do quadro, à direita) */}
      <div
        className="sun-light absolute"
        style={{
          top: "24%",
          right: "-18%",
          width: "1300px",
          height: "1300px",
          background:
            "radial-gradient(closest-side, rgba(255,244,228,0.40), rgba(167,139,250,0.20) 38%, rgba(139,92,246,0.06) 62%, transparent 78%)",
        }}
      />
      <div
        className="sun-light absolute"
        style={{
          top: "30%",
          right: "-10%",
          width: "640px",
          height: "640px",
          background: "radial-gradient(closest-side, rgba(255,250,242,0.55), transparent 58%)",
        }}
      />

      {/* camadas de estrelas com deriva */}
      <StarLayer stars={FAR} className="layer-far" />
      <StarLayer stars={MID} className="layer-mid" />
      <StarLayer stars={NEAR} className="layer-near" />

      {/* sheen direcional sutil reforçando a direção da luz */}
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
