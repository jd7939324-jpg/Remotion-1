import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const MateoVisual: React.FC<{
  exhaustedAmount: number;
  breathingRelief: number;
}> = ({ exhaustedAmount, breathingRelief }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const breath = Math.sin((frame / fps) * Math.PI * (2 + breathingRelief * 1.5));
  const slumpY = interpolate(exhaustedAmount, [0, 1], [0, 26], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const legTilt = interpolate(exhaustedAmount, [0, 1], [3, 18], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const eyeDroop = interpolate(exhaustedAmount, [0, 1], [0, 7], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width="680" height="980" viewBox="0 0 680 980">
      {/* Halo de aire en pecho al respirar */}
      <circle
        cx="340"
        cy="450"
        r={110 + breath * 14 * breathingRelief}
        fill="none"
        stroke="#38BDF8"
        strokeWidth="8"
        opacity={0.35 + breathingRelief * 0.35}
      />

      {/* Inhalador dibujado en mano */}
      <g
        transform={`translate(455, ${370 + slumpY * 0.6}) rotate(${-18 - exhaustedAmount * 22})`}
      >
        <rect x="0" y="28" width="44" height="84" rx="10" fill="#0EA5E9" stroke="#0F172A" strokeWidth="6" />
        <rect x="10" y="0" width="24" height="32" rx="6" fill="#E2E8F0" stroke="#0F172A" strokeWidth="6" />
        <path d="M40 52 L72 44 L72 68 L40 62 Z" fill="#38BDF8" stroke="#0F172A" strokeWidth="5" />
      </g>

      {/* Cabeza */}
      <g transform={`translate(0, ${slumpY + breath * 3})`}>
        <circle cx="340" cy="215" r="105" fill="#FDBA74" stroke="#0F172A" strokeWidth="8" />
        <path
          d="M235 195 C242 95, 438 95, 445 195 C400 148, 280 148, 235 195 Z"
          fill="#1E293B"
        />

        {/* Ojos cansados / entrecerrados */}
        <circle cx="300" cy="215" r="14" fill="#0F172A" />
        <circle cx="380" cy="215" r="14" fill="#0F172A" />
        <path
          d={`M282 ${200 + eyeDroop} Q300 ${212 + eyeDroop} 318 ${202 + eyeDroop}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d={`M362 ${202 + eyeDroop} Q380 ${212 + eyeDroop} 398 ${200 + eyeDroop}`}
          fill="none"
          stroke="#0F172A"
          strokeWidth="7"
          strokeLinecap="round"
        />

        {/* Expresión de cansancio / debilidad */}
        <path
          d={
            exhaustedAmount > 0.5
              ? "M308 268 Q340 250 372 268"
              : "M310 262 Q340 276 370 262"
          }
          fill="none"
          stroke="#0F172A"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>

      {/* Torso */}
      <g transform={`translate(0, ${slumpY * 0.8 + breath * 4})`}>
        <rect
          x="255"
          y="330"
          width="170"
          height="230"
          rx="42"
          fill="#38BDF8"
          stroke="#0F172A"
          strokeWidth="8"
        />
        {/* Brazo izquierdo caído */}
        <rect
          x="195"
          y="355"
          width="52"
          height="175"
          rx="24"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="7"
          transform={`rotate(${8 + exhaustedAmount * 14} 221 365)`}
        />
        {/* Brazo derecho */}
        <rect
          x="433"
          y="355"
          width="52"
          height="175"
          rx="24"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="7"
          transform={`rotate(${-12 - exhaustedAmount * 12} 459 365)`}
        />
      </g>

      {/* Piernas con pesadez / paresia */}
      <rect
        x="272"
        y="550"
        width="56"
        height="270"
        rx="26"
        fill="#1D4ED8"
        stroke="#0F172A"
        strokeWidth="8"
        transform={`rotate(${legTilt} 300 555)`}
      />
      <rect
        x="352"
        y="550"
        width="56"
        height="270"
        rx="26"
        fill="#1D4ED8"
        stroke="#0F172A"
        strokeWidth="8"
        transform={`rotate(${-legTilt * 0.7} 380 555)`}
      />
    </svg>
  );
};

const SalbutamolMolecule: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const rot = frame * 2;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${rot})`}>
      <line x1="-38" y1="-18" x2="0" y2="0" stroke="#E2E8F0" strokeWidth="7" />
      <line x1="0" y1="0" x2="38" y2="-20" stroke="#E2E8F0" strokeWidth="7" />
      <line x1="0" y1="0" x2="10" y2="40" stroke="#E2E8F0" strokeWidth="7" />
      <circle cx="0" cy="0" r="22" fill="#22D3EE" stroke="#0F172A" strokeWidth="5" />
      <circle cx="-42" cy="-20" r="15" fill="#34D399" stroke="#0F172A" strokeWidth="5" />
      <circle cx="42" cy="-22" r="15" fill="#F472B6" stroke="#0F172A" strokeWidth="5" />
      <circle cx="12" cy="44" r="15" fill="#FBBF24" stroke="#0F172A" strokeWidth="5" />
    </g>
  );
};

export const SalbutamolParesia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Escena 1 (0..360): Respiro inicial y cansancio progresivo
  const s1Exhaust = interpolate(frame, [90, 359], [0.1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1Relief = interpolate(frame, [0, 150, 359], [1, 0.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 2 (360..720): Molécula de salbutamol viaja y encaja en receptor beta-2
  const s2Frame = frame - 360;
  const molX = interpolate(s2Frame, [0, 240], [160, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const molY = interpolate(s2Frame, [0, 240], [420, 500], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const receptorGlow = spring({
    frame: Math.max(0, s2Frame - 220),
    fps,
    config: { damping: 12 },
  });

  // Escena 3 (720..1080): Cascada interna Gs -> AC -> AMPc -> PKA
  const s3Frame = frame - 720;
  const cascadeProgress = interpolate(s3Frame, [0, 320], [0, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 4 (1080..1440): Bomba Na+/K+-ATPasa metiendo iones K+ (morados) hacia adentro
  const s4Frame = frame - 1080;
  const pumpCycle = (s4Frame % 90) / 90;
  const kTravelX = interpolate(pumpCycle, [0, 1], [780, 260], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 5 (1440..1800): Vaciado de K+ externo y caída de excitabilidad
  const s5Frame = frame - 1440;
  const kOutsideCount = Math.max(2, Math.round(interpolate(s5Frame, [0, 320], [14, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })));

  // Escena 6 (1800..2250): Mateo agotado / paresia en piernas
  const s6Frame = frame - 1800;
  const s6Exhaust = interpolate(s6Frame, [0, 180], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 7 (2250..2700): Secuencia visual completa de cierre
  const s7Frame = frame - 2250;
  const pulse = 1 + Math.sin((s7Frame / fps) * Math.PI * 3) * 0.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#060B19" }}>
      {/* Escena 1: Mateo aliviado al respirar y luego cansado */}
      <Sequence from={0} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 35%, #1E293B 0%, #060B19 80%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MateoVisual exhaustedAmount={s1Exhaust} breathingRelief={s1Relief} />
        </AbsoluteFill>
      </Sequence>

      {/* Escena 2: Molécula de salbutamol uniéndose a receptor beta-2 en membrana */}
      <Sequence from={360} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #082F49 0%, #060B19 100%)",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Bicapa lipídica de membrana */}
            <rect x="520" y="180" width="90" height="1560" rx="45" fill="#1E3A8A" opacity="0.55" />
            {Array.from({ length: 24 }).map((_, i) => {
              const yPos = 220 + i * 62;
              return (
                <g key={i}>
                  <circle cx="535" cy={yPos} r="22" fill="#60A5FA" stroke="#0F172A" strokeWidth="4" />
                  <circle cx="595" cy={yPos} r="22" fill="#60A5FA" stroke="#0F172A" strokeWidth="4" />
                </g>
              );
            })}

            {/* Receptor beta-2 dibujado en la membrana */}
            <g transform="translate(565, 500)">
              <path
                d="M-65 -95 C15 -95, 55 -45, 55 0 C55 45, 15 95, -65 95 L-35 45 L-35 -45 Z"
                fill={receptorGlow > 0.3 ? "#22D3EE" : "#0284C7"}
                stroke="#0F172A"
                strokeWidth="8"
              />
              <circle
                cx="10"
                cy="0"
                r={55 + receptorGlow * 25}
                fill="none"
                stroke="#67E8F9"
                strokeWidth="6"
                opacity={receptorGlow * 0.7}
              />
            </g>

            {/* Molécula animada de salbutamol */}
            <SalbutamolMolecule x={molX} y={molY} scale={1.7} />
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 3: Cascada intracelular animada (4 eslabones conectados) */}
      <Sequence from={720} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #2E1065 0%, #060B19 100%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {[
              { y: 420, color: "#C084FC", r: 95 },
              { y: 720, color: "#A855F7", r: 105 },
              { y: 1020, color: "#E879F9", r: 115 },
              { y: 1320, color: "#F472B6", r: 125 },
            ].map((node, idx) => {
              const active = cascadeProgress >= idx;
              return (
                <g key={idx}>
                  {idx < 3 && (
                    <line
                      x1="540"
                      y1={node.y + node.r}
                      x2="540"
                      y2={node.y + 300 - 105}
                      stroke={cascadeProgress > idx + 0.4 ? "#F0ABFC" : "#334155"}
                      strokeWidth="14"
                      strokeDasharray="24 16"
                    />
                  )}
                  <circle
                    cx="540"
                    cy={node.y}
                    r={node.r}
                    fill={active ? node.color : "#1E293B"}
                    stroke="#F8FAFC"
                    strokeWidth={active ? "8" : "4"}
                    opacity={active ? 1 : 0.35}
                  />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 4: Bomba Na+/K+-ATPasa metiendo iones K+ hacia el interior */}
      <Sequence from={1080} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #451A03 0%, #060B19 100%)",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Membrana */}
            <rect x="500" y="250" width="80" height="1420" rx="40" fill="#334155" />

            {/* Bomba proteica con compuerta animada */}
            <g transform={`translate(540, 960) scale(${1 + Math.sin(pumpCycle * Math.PI) * 0.12})`}>
              <rect
                x="-85"
                y="-150"
                width="170"
                height="300"
                rx="48"
                fill="#F59E0B"
                stroke="#0F172A"
                strokeWidth="8"
              />
              <ellipse cx="0" cy="0" rx="58" ry="95" fill="#060B19" />
            </g>

            {/* Iones K+ (morados) desplazándose de derecha (exterior) a izquierda (interior) */}
            {[840, 960, 1080].map((yPos, idx) => (
              <circle
                key={idx}
                cx={kTravelX - idx * 45}
                cy={yPos}
                r="34"
                fill="#A855F7"
                stroke="#F3E8FF"
                strokeWidth="6"
              />
            ))}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 5: Caída de iones K+ extracelulares */}
      <Sequence from={1440} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #500724 0%, #060B19 100%)",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {/* Zona extracelular vaciándose de esferas moradas */}
            {Array.from({ length: kOutsideCount }).map((_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              const cx = 640 + col * 130;
              const cy = 540 + row * 140;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="36"
                  fill="#C084FC"
                  stroke="#0F172A"
                  strokeWidth="6"
                />
              );
            })}

            {/* Zona intracelular con alta acumulación */}
            {Array.from({ length: 12 }).map((_, i) => {
              const col = i % 3;
              const row = Math.floor(i / 3);
              const cx = 160 + col * 110;
              const cy = 540 + row * 130;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="34"
                  fill="#9333EA"
                  stroke="#E9D5FF"
                  strokeWidth="5"
                />
              );
            })}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 6: Mateo cansado / paresia en las piernas */}
      <Sequence from={1800} durationInFrames={450}>
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 45%, #7F1D1D 0%, #060B19 82%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MateoVisual exhaustedAmount={s6Exhaust} breathingRelief={0} />
        </AbsoluteFill>
      </Sequence>

      {/* Escena 7: Cierre visual con molécula, receptor, bomba y Mateo */}
      <Sequence from={2250} durationInFrames={450}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #052E16 0%, #060B19 100%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <g transform={`translate(540, 960) scale(${pulse})`}>
              <SalbutamolMolecule x={0} y={-420} scale={2.2} />
              <line x1="0" y1="-320" x2="0" y2="-160" stroke="#4ADE80" strokeWidth="14" />
              <circle cx="0" cy="-80" r="95" fill="#22D3EE" stroke="#0F172A" strokeWidth="8" />
              <line x1="0" y1="15" x2="0" y2="175" stroke="#4ADE80" strokeWidth="14" />
              <circle cx="0" cy="255" r="95" fill="#A855F7" stroke="#0F172A" strokeWidth="8" />
            </g>
          </svg>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
    
