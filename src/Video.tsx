import React from "react";
import {
  AbsoluteFill,
  Easing,
  Series,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type P2 = [number, number];
type Sc = React.FC<{dur: number}>;

const C = {
  bg: "#0b1020",
  skin: "#f2b8a0",
  dermis: "#e58f7c",
  neuron: "#5ee1ff",
  pulse: "#ffd23f",
  na: "#ff6b6b",
  k: "#7bff9c",
  text: "#eaf2ff",
  mut: "#8ea3c7",
  pink: "#ff7ad9",
};
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

/* ---------- helpers ---------- */
const lens = (pts: P2[]) => {
  const L: number[] = [];
  for (let i = 1; i < pts.length; i++) {
    L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  return L;
};
const along = (pts: P2[], p: number): P2 => {
  const L = lens(pts);
  const tot = L.reduce((a, b) => a + b, 0);
  let t = Math.min(Math.max(p, 0), 1) * tot;
  for (let i = 0; i < L.length; i++) {
    if (t <= L[i] || i === L.length - 1) {
      const k = L[i] ? t / L[i] : 0;
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k,
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k,
      ];
    }
    t -= L[i];
  }
  return pts[0];
};
const fracAt = (pts: P2[], i: number) => {
  const L = lens(pts);
  const tot = L.reduce((a, b) => a + b, 0);
  return L.slice(0, i).reduce((a, b) => a + b, 0) / tot;
};
const poly = (pts: P2[]) => pts.map((p) => p.join(",")).join(" ");
const useP = (dur: number, a = 25, b = 25) =>
  interpolate(useCurrentFrame(), [a, dur - b], [0, 1], clamp);

/* ---------- building blocks ---------- */
const T: React.FC<{
  x: number;
  y: number;
  size?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
  children: React.ReactNode;
}> = ({x, y, size = 28, fill = C.text, anchor = "start", weight = 500, children}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fill={fill}
    textAnchor={anchor}
    fontWeight={weight}
    fontFamily="Inter, Arial, sans-serif"
  >
    {children}
  </text>
);

const Pulse: React.FC<{x: number; y: number; r?: number; color?: string}> = ({
  x,
  y,
  r = 16,
  color = C.pulse,
}) => (
  <g filter="url(#glow)">
    <circle cx={x} cy={y} r={r * 2} fill={color} opacity={0.25} />
    <circle cx={x} cy={y} r={r} fill={color} />
  </g>
);

const Trail: React.FC<{pts: P2[]; p: number; color?: string; w?: number}> = ({
  pts,
  p,
  color = C.neuron,
  w = 8,
}) => (
  <>
    <polyline
      points={poly(pts)}
      fill="none"
      stroke="#1e2a52"
      strokeWidth={w + 8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <polyline
      points={poly(pts)}
      fill="none"
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      strokeDasharray={`${Math.min(Math.max(p, 0), 1)} 1`}
    />
  </>
);

const Scene: React.FC<{
  dur: number;
  step: string;
  title: string;
  caption: string;
  children: React.ReactNode;
}> = ({dur, step, title, caption, children}) => {
  const f = useCurrentFrame();
  const op = interpolate(f, [0, 15, dur - 15, dur], [0, 1, 1, 0], clamp);
  const ty = interpolate(f, [0, 20], [30, 0], clamp);
  return (
    <AbsoluteFill
      style={{
        background: C.bg,
        opacity: op,
        fontFamily: "Inter, Arial, sans-serif",
        color: C.text,
      }}
    >
      <svg
        viewBox="0 0 1920 1080"
        style={{position: "absolute", inset: 0, width: "100%", height: "100%"}}
      >
        <defs>
          <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        {children}
      </svg>
      <div style={{position: "absolute", left: 80, top: 50, transform: `translateY(${ty}px)`}}>
        <div style={{color: C.pulse, fontSize: 26, letterSpacing: 4, fontWeight: 700}}>
          {step}
        </div>
        <div style={{fontSize: 60, fontWeight: 800}}>{title}</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          bottom: 40,
          fontSize: 32,
          color: C.mut,
          lineHeight: 1.35,
        }}
      >
        {caption}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- 0 · mapa del viaje ---------- */
const route: P2[] = [
  [240, 880],
  [520, 780],
  [820, 640],
  [1020, 540],
  [1100, 520],
  [1100, 440],
  [1330, 400],
  [1480, 270],
  [1640, 140],
];
const stations: {i: number; t: string; x: number; y: number}[] = [
  {i: 0, t: "Receptor (yema del dedo)", x: 330, y: 940},
  {i: 1, t: "Nervio periférico", x: 520, y: 835},
  {i: 2, t: "Plexo braquial", x: 820, y: 700},
  {i: 3, t: "Ganglio raíz dorsal", x: 1000, y: 600},
  {i: 5, t: "Médula espinal", x: 960, y: 430},
  {i: 6, t: "Tronco encefálico", x: 1330, y: 460},
  {i: 7, t: "Tálamo", x: 1480, y: 325},
  {i: 8, t: "Corteza", x: 1640, y: 200},
];
const S0: Sc = ({dur}) => {
  const p = useP(dur, 20, 20);
  const [x, y] = along(route, p);
  return (
    <Scene
      dur={dur}
      step="VIAJE COMPLETO"
      title="Del dedo al cerebro"
      caption="Un pinchazo en la yema del dedo: la señal llega a tu corteza en una fracción de segundo. Vamos a verlo paso a paso."
    >
      <ellipse cx={1500} cy={230} rx={300} ry={190} fill="#141c38" stroke="#2c3a6b" strokeWidth={4} />
      <Trail pts={route} p={p} />
      {stations.map((s) => {
        const on = p >= fracAt(route, s.i) - 0.001;
        const [cx, cy] = route[s.i];
        return (
          <g key={s.i}>
            <circle cx={cx} cy={cy} r={14} fill={on ? C.pulse : "#2c3a6b"} />
            <T x={s.x} y={s.y} anchor="middle" size={28} fill={on ? C.text : C.mut}>
              {s.t}
            </T>
          </g>
        );
      })}
      <Pulse x={x} y={y} />
    </Scene>
  );
};

/* ---------- 1 · piel y receptores ---------- */
const S1: Sc = ({dur}) => {
  const p = useP(dur, 20, 40);
  const tipY = interpolate(p, [0, 0.5], [250, 548], clamp);
  const hit = p >= 0.5;
  const ring = interpolate(p, [0.5, 0.75], [0, 140], clamp);
  const ringOp = interpolate(p, [0.5, 0.75], [0.8, 0], clamp);
  const branches: string[] = [
    "960,930 960,640 900,570",
    "960,640 1020,565",
    "960,640 960,550",
  ];
  const rec = [
    {x: 420, y: 660, r: 26, t: "Meissner (tacto)", ly: 720},
    {x: 620, y: 600, r: 22, t: "Merkel (presión)", ly: 655},
    {x: 1250, y: 690, r: 30, t: "Ruffini (estiramiento)", ly: 745},
    {x: 1500, y: 700, r: 40, t: "Pacini (vibración)", ly: 780},
  ];
  return (
    <Scene
      dur={dur}
      step="1 · ESTÍMULO"
      title="El pinchazo toca la piel"
      caption="La espina deforma la piel y activa a los nociceptores (terminaciones libres), además de receptores de tacto como Meissner y Merkel."
    >
      <rect x={200} y={540} width={1520} height={70} fill={C.skin} />
      <rect x={200} y={610} width={1520} height={170} fill={C.dermis} />
      <rect x={200} y={780} width={1520} height={150} fill="#b86a5e" />
      <T x={220} y={585} size={24} fill="#5a2d25">Epidermis</T>
      <T x={220} y={660} size={24} fill="#3a1c16">Dermis</T>
      <T x={220} y={830} size={24} fill="#2a1410">Hipodermis</T>
      {branches.map((b, i) => (
        <polyline
          key={i}
          points={b}
          fill="none"
          stroke={C.neuron}
          strokeWidth={6}
          strokeLinecap="round"
          opacity={hit ? 1 : 0.5}
          filter={hit ? "url(#glow)" : undefined}
        />
      ))}
      {rec.map((r) => (
        <g key={r.t}>
          <circle cx={r.x} cy={r.y} r={r.r} fill="#ffd9c7" stroke="#7a3b30" strokeWidth={4} />
          <T x={r.x} y={r.ly} anchor="middle" size={24} fill="#2a1410">
            {r.t}
          </T>
        </g>
      ))}
      <polygon
        points={`${930},${tipY - 230} ${990},${tipY - 230} 960,${tipY}`}
        fill="#cfd8e8"
        stroke="#ffffff"
        strokeWidth={3}
      />
      <T x={1010} y={330} size={28}>Estímulo mecánico (espina)</T>
      <circle cx={960} cy={548} r={ring} fill="none" stroke={C.pulse} strokeWidth={6} opacity={ringOp} />
      <T x={990} y={900} size={26} fill="#ffffff">Nociceptor: terminaciones nerviosas libres</T>
    </Scene>
  );
};

/* ---------- 2 · transducción ---------- */
const S2: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const chX = [600, 960, 1320];
  const chT = ["TRPV1 (calor)", "Piezo2 / ASIC (mecánico, ácido)", "TRPA1 (químico, frío)"];
  const gapW = interpolate(p, [0.1, 0.2], [4, 36], clamp);
  const barH = interpolate(p, [0.15, 0.9], [0, 420], clamp);
  const over = barH >= 252;
  return (
    <Scene
      dur={dur}
      step="2 · TRANSDUCCIÓN"
      title="La energía se vuelve señal eléctrica"
      caption="El estímulo abre canales iónicos de la membrana. Entran Na⁺ y Ca²⁺, la célula se despolariza y se forma el potencial generador."
    >
      <rect x={200} y={520} width={1360} height={100} fill="#5b3a7a" opacity={0.6} />
      {chX.map((cx, i) => (
        <g key={i}>
          <rect x={cx - 45} y={500} width={45 - gapW / 2} height={140} fill="#e0b0ff" />
          <rect x={cx + gapW / 2} y={500} width={45 - gapW / 2} height={140} fill="#e0b0ff" />
          <T x={cx} y={470} anchor="middle" size={24}>{chT[i]}</T>
        </g>
      ))}
      {p > 0.12 &&
        Array.from({length: 18}, (_, i) => {
          const ph = (p * 5 + i * 0.137) % 1;
          const cx = chX[i % 3] + (((i * 7) % 5) - 2) * 8;
          const cy = interpolate(ph, [0, 1], [300, 800]);
          const op = interpolate(ph, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
          return <circle key={i} cx={cx} cy={cy} r={11} fill={i % 3 === 0 ? C.pulse : C.na} opacity={op} />;
        })}
      <T x={220} y={290} size={26} fill={C.mut}>Exterior · Na⁺ (rojo) y Ca²⁺ (amarillo)</T>
      <T x={220} y={880} size={26} fill={C.mut}>Interior · −70 mV en reposo</T>
      <rect x={1700} y={380} width={60} height={420} fill="none" stroke={C.mut} strokeWidth={3} />
      <rect x={1700} y={800 - barH} width={60} height={barH} fill={over ? C.pulse : C.neuron} />
      <line x1={1680} x2={1780} y1={548} y2={548} stroke={C.na} strokeWidth={4} />
      <T x={1670} y={540} anchor="end" size={24} fill={C.na}>umbral</T>
      <T x={1730} y={340} anchor="middle" size={24}>Potencial generador</T>
    </Scene>
  );
};

/* ---------- 3 · potencial de acción ---------- */
const apv = (t: number) =>
  interpolate(t, [0, 0.18, 0.28, 0.46, 0.7, 1], [-70, -55, 40, -80, -70, -70]);
const gx = (t: number) => 300 + t * 1320;
const gy = (mv: number) => 520 - mv * 3.6;
const S3: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const pts: P2[] = Array.from({length: 121}, (_, i) => [gx(i / 120), gy(apv(i / 120))]);
  return (
    <Scene
      dur={dur}
      step="3 · POTENCIAL DE ACCIÓN"
      title="Todo o nada"
      caption="Si el potencial generador supera el umbral (−55 mV), se abren los canales Nav: entra Na⁺, luego sale K⁺. Nace el potencial de acción."
    >
      {[-70, -55, 0].map((mv) => (
        <g key={mv}>
          <line x1={300} x2={1620} y1={gy(mv)} y2={gy(mv)} stroke={mv === -55 ? C.na : "#2c3a6b"} strokeWidth={2} strokeDasharray="10 10" />
          <T x={280} y={gy(mv) + 8} anchor="end" size={24} fill={mv === -55 ? C.na : C.mut}>{mv}</T>
        </g>
      ))}
      <T x={300} y={230} size={24} fill={C.mut}>mV</T>
      <T x={1620} y={920} anchor="end" size={24} fill={C.mut}>tiempo (ms)</T>
      <Trail pts={pts} p={p} color={C.pulse} w={8} />
      {(() => {
        const [x, y] = along(pts, p);
        return <Pulse x={x} y={y} r={14} />;
      })()}
      {p > 0.2 && <T x={590} y={470} anchor="end" size={26} fill={C.na}>Despolarización: entra Na⁺</T>}
      {p > 0.4 && <T x={800} y={500} size={26} fill={C.k}>Repolarización: sale K⁺</T>}
      {p > 0.6 && <T x={1000} y={860} size={26} fill={C.neuron}>Hiperpolarización → período refractario</T>}
      <T x={1620} y={290} anchor="end" size={26}>Si no llega al umbral, no hay señal</T>
    </Scene>
  );
};

/* ---------- 4 · axón ---------- */
const nodesX = [175, ...Array.from({length: 7}, (_, k) => 370 + k * 190), 1705];
const saltatory = (q: number) => {
  const idx = Math.min(q, 0.9999) * 8;
  const b = Math.floor(idx);
  const fr = idx - b;
  return nodesX[b] + (nodesX[b + 1] - nodesX[b]) * Easing.out(Easing.cubic)(fr);
};
const S4: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const xA = saltatory(p);
  const xC = 175 + (1705 - 175) * p * 0.3;
  return (
    <Scene
      dur={dur}
      step="4 · CONDUCCIÓN"
      title="El impulso viaja por el axón"
      caption="La fibra Aδ (mielinizada) salta de nodo en nodo y llega primero. La fibra C, sin mielina, es lenta: por eso hay un dolor agudo y luego uno sordo."
    >
      <T x={200} y={250} size={30} fill={C.neuron}>Fibra Aδ · mielinizada · 5–30 m/s · dolor agudo</T>
      <line x1={150} x2={1730} y1={380} y2={380} stroke={C.neuron} strokeWidth={8} />
      {Array.from({length: 8}, (_, i) => (
        <rect key={i} x={200 + i * 190} y={345} width={150} height={70} rx={30} fill="#e8d6a0" />
      ))}
      <line x1={940} x2={940} y1={310} y2={375} stroke={C.mut} strokeWidth={2} />
      <T x={940} y={300} anchor="middle" size={22} fill={C.mut}>Nodo de Ranvier (canales Na⁺)</T>
      <T x={275} y={460} anchor="middle" size={22} fill={C.mut}>Célula de Schwann (mielina)</T>
      <Pulse x={xA} y={380} />

      <T x={200} y={620} size={30} fill={C.pink}>Fibra C · sin mielina · 0.5–2 m/s · dolor sordo y lento</T>
      <line x1={150} x2={1730} y1={700} y2={700} stroke={C.pink} strokeWidth={6} />
      <Pulse x={xC} y={700} color={C.pink} />
      <T x={200} y={800} size={24} fill={C.mut}>El impulso se regenera en cada tramo: no pierde fuerza.</T>
    </Scene>
  );
};

/* ---------- 5 · ganglio raíz dorsal ---------- */
const S5: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const path: P2[] = [[120, 540], [1000, 540], [1560, 540]];
  const [x, y] = along(path, p);
  return (
    <Scene
      dur={dur}
      step="5 · GANGLIO DE LA RAÍZ DORSAL"
      title="La neurona de primer orden"
      caption="El cuerpo celular vive en el ganglio, fuera de la médula. Su axón tiene forma de T: el impulso pasa de largo, aún sin sinapsis."
    >
      <rect x={1500} y={300} width={300} height={480} rx={30} fill="#2a3566" />
      <T x={1650} y={850} anchor="middle" size={26} fill={C.mut}>Médula espinal</T>
      <Trail pts={path} p={p} />
      <line x1={1000} x2={1000} y1={540} y2={640} stroke={C.neuron} strokeWidth={8} />
      {Array.from({length: 10}, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={1000 + Math.cos(a) * 100} cy={720 + Math.sin(a) * 100} r={14} fill="#7a8bd6" opacity={0.7} />;
      })}
      <circle cx={1000} cy={720} r={80} fill="#1f6f8b" stroke={C.neuron} strokeWidth={5} />
      <circle cx={1000} cy={720} r={30} fill="#0d3a4d" />
      <T x={1130} y={700} size={26}>Soma (neurona de 1er orden)</T>
      <T x={1130} y={738} size={24} fill={C.mut}>rodeada de glía satélite</T>
      <T x={120} y={480} size={26}>Rama periférica (viene del dedo)</T>
      <T x={1120} y={480} size={26}>Rama central → raíz dorsal</T>
      <Pulse x={x} y={y} />
    </Scene>
  );
};

/* ---------- 6 · sinapsis asta dorsal ---------- */
const S6: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const q1 = interpolate(p, [0, 0.28], [0, 1], clamp);
  const postGlow = interpolate(p, [0.55, 0.7], [0, 1], clamp);
  const q2 = interpolate(p, [0.7, 1], [0, 1], clamp);
  return (
    <Scene
      dur={dur}
      step="6 · ASTA DORSAL"
      title="Primera sinapsis"
      caption="El Ca²⁺ libera glutamato y sustancia P. La neurona de segundo orden se activa; los astrocitos y la microglía modulan esta sinapsis."
    >
      <polyline points="100,380 550,380" fill="none" stroke={C.neuron} strokeWidth={8} />
      <ellipse cx={800} cy={380} rx={250} ry={110} fill="#1f6f8b" stroke={C.neuron} strokeWidth={4} />
      <ellipse cx={800} cy={700} rx={280} ry={130} fill={`rgba(94,225,255,${0.12 + 0.4 * postGlow})`} stroke="#6f8fd6" strokeWidth={4} />
      {Array.from({length: 12}, (_, i) => {
        const ph = Math.min(Math.max((p - 0.3) * 2.2 - i * 0.03, 0), 1);
        const x = 680 + (i % 4) * 60;
        const y = interpolate(ph, [0, 1], [420, 640]);
        return <circle key={i} cx={x} cy={y} r={10} fill={i % 2 ? C.pink : C.pulse} />;
      })}
      {p < 0.32 && (() => {
        const [x, y] = along([[100, 380], [550, 380]], q1);
        return <Pulse x={x} y={y} />;
      })()}
      <polyline points="1080,700 1800,700" fill="none" stroke={C.neuron} strokeWidth={8} opacity={0.4 + 0.6 * postGlow} />
      {p > 0.7 && (() => {
        const [x, y] = along([[1080, 700], [1800, 700]], q2);
        return <Pulse x={x} y={y} />;
      })()}
      <T x={1120} y={330} size={28}>Terminal presináptico · Ca²⁺ libera vesículas</T>
      <T x={1120} y={545} size={28}>Hendidura: glutamato (amarillo) + sustancia P (rosa)</T>
      <T x={800} y={880} anchor="middle" size={26}>Neurona de 2º orden · receptores AMPA / NMDA / NK1</T>
      <T x={1120} y={790} size={24} fill={C.mut}>Astrocitos y microglía modulan la sinapsis.</T>
      <T x={1120} y={825} size={24} fill={C.mut}>Interneuronas (GABA/glicina) pueden frenar la señal.</T>
    </Scene>
  );
};

/* ---------- 7 · decusación ---------- */
const S7: Sc = ({dur}) => {
  const f = useCurrentFrame();
  const p = useP(dur, 20, 30);
  const path: P2[] = [[1100, 380], [1090, 470], [960, 590], [800, 650], [690, 650]];
  const [x, y] = along(path, p);
  const arrowY = interpolate(f % 40, [0, 40], [10, -10]);
  return (
    <Scene
      dur={dur}
      step="7 · MÉDULA ESPINAL"
      title="Cruza al lado opuesto"
      caption="La neurona de 2º orden cruza por la comisura blanca anterior y sube por el tracto espinotalámico. El dedo derecho se procesa en el cerebro izquierdo."
    >
      <ellipse cx={960} cy={580} rx={430} ry={330} fill="#1b2547" stroke="#2c3a6b" strokeWidth={4} />
      <ellipse cx={960} cy={590} rx={130} ry={110} fill="#3a4a8a" />
      <ellipse cx={830} cy={430} rx={55} ry={120} fill="#3a4a8a" transform="rotate(-20 830 430)" />
      <ellipse cx={1090} cy={430} rx={55} ry={120} fill="#3a4a8a" transform="rotate(20 1090 430)" />
      <ellipse cx={800} cy={690} rx={100} ry={70} fill="#3a4a8a" />
      <ellipse cx={1120} cy={690} rx={100} ry={70} fill="#3a4a8a" />
      <rect x={900} y={270} width={120} height={100} rx={20} fill="#6b7bbf" />
      <line x1={1020} x2={1410} y1={320} y2={300} stroke={C.mut} strokeWidth={2} />
      <T x={1420} y={296} size={24} fill={C.mut}>Columnas dorsales:</T>
      <T x={1420} y={330} size={24} fill={C.mut}>tacto fino y propiocepción</T>
      <T x={1420} y={364} size={24} fill={C.mut}>suben sin cruzar</T>
      <T x={1420} y={398} size={24} fill={C.mut}>(cruzan en el bulbo)</T>
      <T x={1200} y={395} size={24}>Raíz dorsal · neurona 1</T>
      <Trail pts={path} p={p} />
      <circle cx={690} cy={650} r={45} fill="none" stroke={C.pulse} strokeWidth={5} />
      <text x={690} y={668 + arrowY} fontSize={50} fill={C.pulse} textAnchor="middle">↑</text>
      <T x={690} y={735} anchor="middle" size={24}>Tracto espinotalámico</T>
      <T x={690} y={765} anchor="middle" size={22} fill={C.mut}>(lado opuesto)</T>
      <T x={960} y={870} anchor="middle" size={24} fill={C.mut}>Comisura blanca anterior: aquí se cruza</T>
      <Pulse x={x} y={y} />
    </Scene>
  );
};

/* ---------- 8 · ascenso ---------- */
const S8: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const ys = [880, 720, 560, 400, 260];
  const items = [
    {n: "Médula espinal", d: "tracto espinotalámico anterolateral"},
    {n: "Bulbo raquídeo", d: "aquí cruzan las columnas dorsales (tacto fino)"},
    {n: "Puente", d: "colaterales a la formación reticular → alerta"},
    {n: "Mesencéfalo", d: "sustancia gris periacueductal → analgesia endógena"},
    {n: "Tálamo (núcleo VPL)", d: "3ª neurona: la central de relevo sensorial"},
  ];
  const py = interpolate(p, [0, 1], [880, 260]);
  return (
    <Scene
      dur={dur}
      step="8 · TRONCO ENCEFÁLICO Y TÁLAMO"
      title="Ascenso hacia el cerebro"
      caption="La señal sube por el tronco encefálico, activa circuitos de alerta y de control del dolor, y hace relevo en el tálamo."
    >
      <Trail pts={ys.map((yy) => [700, yy] as P2)} p={p} />
      {items.map((it, i) => {
        const on = p >= i / 4 - 0.001;
        return (
          <g key={it.n}>
            <circle cx={700} cy={ys[i]} r={20} fill={on ? C.pulse : "#2c3a6b"} />
            <T x={780} y={ys[i] - 4} size={36} weight={700} fill={on ? C.text : C.mut}>{it.n}</T>
            <T x={780} y={ys[i] + 32} size={26} fill={C.mut}>{it.d}</T>
          </g>
        );
      })}
      <Pulse x={700} y={py} />
    </Scene>
  );
};

/* ---------- 9 · corteza ---------- */
const S9: Sc = ({dur}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = useP(dur, 20, 40);
  const qA = interpolate(p, [0, 0.4], [0, 1], clamp);
  const qB = interpolate(p, [0.4, 0.75], [0, 1], clamp);
  const toS1: P2[] = [[760, 640], [780, 520], [820, 400], [860, 320]];
  const toCing: P2[] = [[860, 320], [1080, 440]];
  const toIns: P2[] = [[860, 320], [980, 610]];
  const sp = spring({frame: f - Math.round(dur * 0.8), fps, config: {damping: 10}});
  const s1On = p > 0.4;
  const limbic = p > 0.75;
  return (
    <Scene
      dur={dur}
      step="9 · CORTEZA"
      title="Aquí aparece la percepción"
      caption="S1 localiza y mide el estímulo. El cíngulo y la ínsula le añaden lo desagradable y la sensación corporal. Ahora sí: ¡Ay!"
    >
      <ellipse cx={800} cy={560} rx={480} ry={330} fill="#141c38" stroke="#2c3a6b" strokeWidth={4} />
      <polyline points="940,240 860,380 820,470" fill="none" stroke={C.bg} strokeWidth={6} />
      <polyline points="890,250 810,380 770,470" fill="none" stroke={C.pulse} strokeWidth={36} strokeLinecap="round" opacity={s1On ? 0.9 : 0.25} filter={s1On ? "url(#glow)" : undefined} />
      <circle cx={760} cy={640} r={40} fill="#7a4b8f" />
      <T x={760} y={705} anchor="middle" size={24}>Tálamo</T>
      <circle cx={1080} cy={440} r={30} fill={C.pink} opacity={limbic ? 1 : 0.25} />
      <circle cx={980} cy={610} r={30} fill={C.k} opacity={limbic ? 1 : 0.25} />
      {p < 0.42 && (() => {
        const [x, y] = along(toS1, qA);
        return <Pulse x={x} y={y} />;
      })()}
      {p >= 0.4 && p < 0.78 && (
        <>
          {(() => {
            const [x, y] = along(toCing, qB);
            return <Pulse x={x} y={y} color={C.pink} />;
          })()}
          {(() => {
            const [x, y] = along(toIns, qB);
            return <Pulse x={x} y={y} color={C.k} />;
          })()}
        </>
      )}
      <circle cx={1360} cy={290} r={12} fill={C.pulse} />
      <T x={1390} y={298} size={28}>S1 · dónde y qué intensidad</T>
      <circle cx={1360} cy={460} r={12} fill={C.pink} />
      <T x={1390} y={468} size={28}>Cíngulo anterior · lo desagradable</T>
      <circle cx={1360} cy={630} r={12} fill={C.k} />
      <T x={1390} y={638} size={28}>Ínsula · sensación corporal</T>
      <g transform={`translate(520 300) scale(${sp})`}>
        <ellipse cx={0} cy={0} rx={90} ry={55} fill="#ffffff" />
        <T x={0} y={16} anchor="middle" size={48} weight={800} fill={C.bg}>¡Ay!</T>
      </g>
    </Scene>
  );
};

/* ---------- 10 · respuesta ---------- */
const S10: Sc = ({dur}) => {
  const p = useP(dur, 20, 30);
  const seg = (a: number, b: number) => interpolate(p, [a, b], [0, 1], clamp);
  const sens: P2[] = [[250, 850], [960, 600]];
  const reflex: P2[] = [[960, 600], [250, 330]];
  const up: P2[] = [[960, 600], [1650, 300]];
  const down: P2[] = [[1650, 300], [960, 600], [250, 330]];
  const mR = interpolate(p, [0.4, 0.45, 0.6], [40, 62, 50], clamp);
  const brainOn = p > 0.6;
  const vis = (a: number, b: number) => p > a && p < b;
  return (
    <Scene
      dur={dur}
      step="10 · RESPUESTA"
      title="Y el cuerpo responde"
      caption="Primero actúa el reflejo espinal: la mano se retira antes de que seas consciente del dolor. Luego la corteza motora ordena el movimiento voluntario."
    >
      <Trail pts={sens} p={seg(0, 0.2)} color={C.neuron} w={6} />
      <Trail pts={reflex} p={seg(0.2, 0.4)} color={C.na} w={6} />
      <Trail pts={up} p={seg(0.2, 0.6)} color={C.neuron} w={6} />
      <Trail pts={down} p={seg(0.65, 1)} color={C.k} w={6} />
      <circle cx={250} cy={850} r={30} fill={C.skin} />
      <T x={250} y={915} anchor="middle" size={26}>Piel (dedo)</T>
      <circle cx={960} cy={600} r={36} fill="#3a4a8a" stroke={C.neuron} strokeWidth={4} />
      <T x={960} y={670} anchor="middle" size={26}>Médula espinal</T>
      <ellipse cx={250} cy={330} rx={mR + 30} ry={mR} fill={p > 0.4 ? C.na : "#7a3b3b"} />
      <T x={250} y={260} anchor="middle" size={26}>Músculo flexor</T>
      <ellipse cx={1650} cy={300} rx={130} ry={80} fill={brainOn ? "#4f6bd6" : "#1f2a5a"} />
      <T x={1650} y={410} anchor="middle" size={26}>Cerebro (corteza motora)</T>
      {vis(0, 0.2) && (() => { const [x, y] = along(sens, seg(0, 0.2)); return <Pulse x={x} y={y} color={C.neuron} />; })()}
      {vis(0.2, 0.4) && (() => { const [x, y] = along(reflex, seg(0.2, 0.4)); return <Pulse x={x} y={y} color={C.na} />; })()}
      {vis(0.2, 0.6) && (() => { const [x, y] = along(up, seg(0.2, 0.6)); return <Pulse x={x} y={y} color={C.neuron} />; })()}
      {vis(0.65, 1) && (() => { const [x, y] = along(down, seg(0.65, 1)); return <Pulse x={x} y={y} color={C.k} />; })()}
      <T x={1150} y={760} size={24} fill={C.neuron}>— vía sensorial ascendente</T>
      <T x={1150} y={800} size={24} fill={C.na}>— reflejo espinal (motoneurona α → músculo)</T>
      <T x={1150} y={840} size={24} fill={C.k}>— vía corticoespinal descendente (voluntario)</T>
      <T x={1150} y={890} size={24} fill={C.mut}>Unión neuromuscular: acetilcolina → contracción</T>
    </Scene>
  );
};

/* ---------- 11 · resumen ---------- */
const S11: Sc = ({dur}) => {
  const f = useCurrentFrame();
  const items = [
    "Estímulo mecánico en la piel",
    "Nociceptor: se abren canales (Na⁺/Ca²⁺)",
    "Potencial de acción (todo o nada)",
    "Axón Aδ / C → nervio periférico",
    "Ganglio de la raíz dorsal",
    "Asta dorsal: sinapsis (glutamato, sustancia P)",
    "Cruce → tracto espinotalámico",
    "Tronco encefálico",
    "Tálamo (VPL)",
    "Corteza S1, cíngulo e ínsula → percepción",
    "Respuesta: reflejo + movimiento voluntario",
  ];
  return (
    <Scene
      dur={dur}
      step="RESUMEN"
      title="El recorrido completo"
      caption="Todo esto ocurre en una fracción de segundo."
    >
      {items.map((t, i) => {
        const op = interpolate(f, [20 + i * 12, 32 + i * 12], [0, 1], clamp);
        const y = 250 + i * 62;
        return (
          <g key={t} opacity={op}>
            <circle cx={140} cy={y - 10} r={18} fill={C.pulse} />
            <T x={140} y={y - 2} anchor="middle" size={22} weight={800} fill={C.bg}>{i + 1}</T>
            <T x={190} y={y} size={36}>{t}</T>
          </g>
        );
      })}
    </Scene>
  );
};

/* ---------- composición ---------- */
const scenes: Sc[] = [S0, S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11];
const DURS = [210, 180, 180, 180, 210, 150, 210, 210, 210, 210, 270, 210];
export const TOTAL = DURS.reduce((a, b) => a + b, 0);

export const Video: React.FC = () => (
  <Series>
    {scenes.map((S, i) => (
      <Series.Sequence key={i} durationInFrames={DURS[i]}>
        <S dur={DURS[i]} />
      </Series.Sequence>
    ))}
  </Series>
);
