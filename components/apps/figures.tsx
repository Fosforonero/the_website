// Inline SVG figures for the app pages and the related articles.
// Curves are COMPUTED from the formula stated in the caption; bars show values
// measured on our own test bench, and every caption says how. No decorative data.
import type { ReactNode } from "react";
import type { FigureId } from "@/lib/apps/types";
import type { Locale } from "@/lib/site";

// Small viewBox on purpose: on a 390 px phone the labels must stay readable.
const W = 440;
const H = 270;
const L = 34;
const R = 12;
const T = 22;
const B = 46;
const mono = { fontFamily: "var(--font-mono)", fontSize: 12, fill: "var(--color-dim)" } as const;
const ink = { ...mono, fill: "var(--color-ink)", fontWeight: 600 } as const;
const GREEN = "#00A341";
const BLUE = "#2563eb";
const GREY = "#c9c9c2";

type Pt = [number, number];
type Line = { points: Pt[]; color: string; label: string; dash?: boolean; at: number; dy?: number; mark?: Pt };

function num(v: number, locale: Locale, d = 0): string {
  return v.toLocaleString(locale === "it" ? "it-IT" : "en-GB", { minimumFractionDigits: d, maximumFractionDigits: d });
}

function Curves({ lines, xs, ys, x, y, locale, title, yd = 0 }: { lines: Line[]; xs: number[]; ys: number[]; x: string; y: string; locale: Locale; title: string; yd?: number }) {
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const px = (v: number) => L + ((v - x0) / (x1 - x0)) * (W - L - R);
  const py = (v: number) => H - B - ((v - y0) / (y1 - y0)) * (H - T - B);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <title>{title}</title>
      {ys.map((v) => (
        <g key={`y${v}`}>
          <line x1={L} x2={W - R} y1={py(v)} y2={py(v)} stroke="var(--color-rule)" />
          <text x={L - 8} y={py(v) + 4} textAnchor="end" style={mono}>{num(v, locale, yd)}</text>
        </g>
      ))}
      {xs.map((v) => (
        <text key={`x${v}`} x={px(v)} y={H - B + 18} textAnchor="middle" style={mono}>{num(v, locale)}</text>
      ))}
      <text x={(L + W - R) / 2} y={H - 8} textAnchor="middle" style={mono}>{x}</text>
      <text x={L} y={12} style={mono}>{y}</text>
      {lines.map((l) => {
        const [ex, ey] = l.points[Math.min(l.points.length - 1, Math.round(l.at * (l.points.length - 1)))] ?? [x0, y0];
        return (
          <g key={l.label}>
            <polyline points={l.points.map(([a, b]) => `${px(a).toFixed(1)},${py(b).toFixed(1)}`).join(" ")} fill="none" stroke={l.color} strokeWidth={2.5} strokeDasharray={l.dash ? "6 5" : undefined} strokeLinejoin="round" />
            <text x={px(ex) + (l.at > 0.5 ? 0 : 4)} y={py(ey) + (l.dy ?? -9)} textAnchor={l.at > 0.5 ? "end" : "start"} style={{ ...ink, fill: l.color }}>{l.label}</text>
            {l.mark ? <circle cx={px(l.mark[0])} cy={py(l.mark[1])} r={5} fill={l.color} /> : null}
          </g>
        );
      })}
    </svg>
  );
}

type Pair = { name: string; before: number; after: number };
function Bars({ rows, max, unit, d, locale, title, legend }: { rows: Pair[]; max: number; unit: string; d: number; locale: Locale; title: string; legend: [string, string] }) {
  const row = 84;
  const h = 30 + rows.length * row;
  const wide = W - 78;
  return (
    <svg viewBox={`0 0 ${W} ${h}`} role="img" aria-label={title} style={{ width: "100%", height: "auto", display: "block" }}>
      <title>{title}</title>
      <rect x={0} y={2} width={11} height={11} rx={2} fill={GREY} />
      <text x={17} y={12} style={mono}>{legend[0]}</text>
      <rect x={190} y={2} width={11} height={11} rx={2} fill={GREEN} />
      <text x={207} y={12} style={mono}>{legend[1]}</text>
      {rows.map((r, i) => {
        const y = 30 + i * row;
        return (
          <g key={r.name}>
            <text x={0} y={y + 14} style={{ ...ink, fontFamily: "var(--font-sans)", fontSize: 14 }}>{r.name}</text>
            {[r.before, r.after].map((v, k) => (
              <g key={k}>
                <rect x={0} y={y + 22 + k * 24} width={Math.max(2, (v / max) * wide)} height={19} rx={4} fill={k ? GREEN : GREY} />
                <text x={8 + (v / max) * wide} y={y + 36 + k * 24} style={ink}>{num(v, locale, d)}{unit}</text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);

const FIGURES: Record<FigureId, (locale: Locale) => ReactNode> = {
  // SNR gain of averaging n frames when a fraction f of the noise variance is fixed-pattern: 1 / sqrt((1-f)/n + f)
  stacking: (l) => {
    const it = l === "it";
    const f = 0.012;
    return (
      <Curves
        locale={l}
        title={it ? "Guadagno di pulizia sommando i fotogrammi" : "Noise reduction from stacking frames"}
        x={it ? "fotogrammi sommati" : "stacked frames"}
        y={it ? "volte più pulita di un fotogramma solo" : "times cleaner than one frame"}
        xs={[1, 10, 20, 30, 40, 50]}
        ys={[0, 2, 4, 6, 8]}
        lines={[
          { points: range(1, 50, 98).map((n): Pt => [n, Math.sqrt(n)]), color: BLUE, dash: true, label: it ? "teoria: √n" : "theory: √n", at: 0.6, dy: -16 },
          { points: range(1, 50, 98).map((n): Pt => [n, 1 / Math.sqrt((1 - f) / n + f)]), color: GREEN, label: it ? "con rumore fisso del sensore (1,2%)" : "with fixed sensor noise (1.2%)", at: 0.99, dy: 72 },
        ]}
      />
    );
  },
  night: (l) => {
    const it = l === "it";
    return (
      <Bars
        locale={l}
        title={it ? "Somiglianza all'immagine senza rumore, prima e dopo" : "Similarity to the noise-free image, before and after"}
        legend={it ? ["un fotogramma", "somma allineata"] : ["single frame", "aligned stack"]}
        max={1}
        unit=""
        d={2}
        rows={[
          { name: it ? "Telefono in mano" : "Handheld phone", before: 0.44, after: 0.81 },
          { name: it ? "Telefono appoggiato" : "Phone at rest", before: 0.72, after: 0.82 },
        ]}
      />
    );
  },
  sounds: (l) => {
    const it = l === "it";
    return (
      <Bars
        locale={l}
        title={it ? "Suoni riconosciuti correttamente" : "Sounds recognised correctly"}
        legend={it ? ["rete precedente", "CED-Tiny"] : ["previous network", "CED-Tiny"]}
        max={100}
        unit="%"
        d={1}
        rows={[{ name: it ? "294 clip di ESC-50" : "294 ESC-50 clips", before: 82.0, after: 89.8 }]}
      />
    );
  },
  // Range resolution c / 2B
  sonar: (l) => {
    const it = l === "it";
    return (
      <Curves
        locale={l}
        title={it ? "Risoluzione in distanza del sonar in funzione della banda" : "Sonar range resolution versus bandwidth"}
        x={it ? "larghezza di banda (kHz)" : "bandwidth (kHz)"}
        y={it ? "cm tra due echi distinguibili, c / 2B" : "cm between two separable echoes, c / 2B"}
        xs={[1, 2, 3, 4, 5, 6]}
        ys={[0, 5, 10, 15, 20]}
        lines={[{ points: range(1, 6, 100).map((b): Pt => [b, (343 / (2 * b * 1000)) * 100]), color: GREEN, label: it ? "4 kHz in GhostLidar: 4,3 cm" : "4 kHz in GhostLidar: 4.3 cm", at: 0.4, dy: -18, mark: [4, 4.29] }]}
      />
    );
  },
  // Spacing between samples: 2 d tan(fov/2) / n, with a 69° horizontal field of view
  sampling: (l) => {
    const it = l === "it";
    const s = (n: number) => range(0.3, 5, 60).map((d): Pt => [d, ((2 * d * Math.tan((69 * Math.PI) / 360)) / n) * 1000]);
    return (
      <Curves
        locale={l}
        title={it ? "Distanza tra due punti misurati, LiDAR e fotocamera" : "Distance between two samples, LiDAR and camera"}
        x={it ? "distanza dall'oggetto (m)" : "distance from the object (m)"}
        y={it ? "mm tra due punti vicini" : "mm between neighbouring samples"}
        xs={[0, 1, 2, 3, 4, 5]}
        ys={[0, 5, 10, 15, 20, 25, 30]}
        lines={[
          { points: s(256), color: BLUE, label: it ? "mappa LiDAR, 256 punti" : "LiDAR map, 256 samples", at: 0.72, dy: -14 },
          { points: s(4032), color: GREEN, label: it ? "foto, 4032 pixel" : "photo, 4032 pixels", at: 0.95 },
        ]}
      />
    );
  },
  coverage: (l) => {
    const it = l === "it";
    return (
      <Bars
        locale={l}
        title={it ? "Superficie con una misura di profondità, prima e dopo il completamento" : "Surface with a depth value, before and after filling"}
        legend={it ? ["solo ARCore", "con la rete"] : ["ARCore only", "with the network"]}
        max={100}
        unit="%"
        d={0}
        rows={[
          { name: it ? "Scena peggiore" : "Worst scene", before: 17, after: 52 },
          { name: it ? "Scena migliore" : "Best scene", before: 67, after: 88 },
        ]}
      />
    );
  },
  walls: (l) => {
    const it = l === "it";
    return (
      <Bars
        locale={l}
        title={it ? "Errore medio sulla lunghezza dei lati di una stanza" : "Mean error on room side lengths"}
        legend={it ? ["pareti stimate", "ricalibrate"] : ["estimated walls", "re-fitted"]}
        max={3.4}
        unit=" cm"
        d={1}
        rows={[{ name: it ? "60 stanze simulate" : "60 simulated rooms", before: 2.7, after: 0.5 }]}
      />
    );
  },
};

export function AppFigure({ id, locale, caption }: { id: FigureId; locale: Locale; caption?: string }) {
  return (
    <figure style={{ margin: "1.8em 0", padding: "clamp(16px, 3vw, 26px)", background: "var(--color-card, #fff)", border: "1px solid var(--color-rule)", borderRadius: 14 }}>
      {FIGURES[id](locale)}
      {caption ? (
        <figcaption style={{ marginTop: 14, fontSize: 13.5, lineHeight: 1.55, color: "var(--color-dim)" }}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
