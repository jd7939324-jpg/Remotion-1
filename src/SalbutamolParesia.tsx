import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const ExpressiveEyes: React.FC<{
  cx: number;
  cy: number;
  tired?: number;
  surprised?: boolean;
}> = ({ cx, cy, tired = 0, surprised = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const blink = Math.sin((frame / fps) * Math.PI * 3.5) > 0.96;
  const radius = surprised ? 18 : 14;
  const lidDrop = tired * 10;

  return (
    <g>
      <circle cx={cx - 42} cy={cy} r={radius + 6} fill="#FFFFFF" stroke="#0F172A" strokeWidth="6" />
      <circle cx={cx + 42} cy={cy} r={radius + 6} fill="#FFFFFF" stroke="#0F172A" strokeWidth="6" />
      {!blink && (
        <>
          <circle cx={cx - 42} cy={cy + tired * 4} r={radius * 0.55} fill="#0F172A" />
          <circle cx={cx + 42} cy={cy + tired * 4} r={radius * 0.55} fill="#0F172A" />
          <circle cx={cx - 46} cy={cy - 5 + tired * 4} r="4" fill="#FFFFFF" />
          <circle cx={cx + 38} cy={cy - 5 + tired * 4} r="4" fill="#FFFFFF" />
        </>
      )}
      {tired > 0.15 && (
        <>
          <path
            d={`M${cx - 64} ${cy - 18 + lidDrop} L${cx - 20} ${cy - 8 + lidDrop}`}
            stroke="#0F172A"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={`M${cx + 64} ${cy - 18 + lidDrop} L${cx + 20} ${cy - 8 + lidDrop}`}
            stroke="#0F172A"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
};

const MateoSceneCharacter: React.FC<{
  takingDose: number;
  fatigue: number;
}> = ({ takingDose, fatigue }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const quickPulse = Math.sin((frame / fps) * Math.PI * 5);
  const slump = interpolate(fatigue, [0, 1], [0, 38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const legAngle = interpolate(fatigue, [0, 1], [2, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const inhalerLift = interpolate(takingDose, [0, 0.5, 1], [0, -55, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width="860" height="1450" viewBox="0 0 860 1450">
      {/* Ondas de aire al inhalar */}
      {takingDose > 0.15 && (
        <g opacity={takingDose}>
          <path
            d="M470 520 Q540 480 610 520"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M490 560 Q555 525 620 560"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Piernas con debilidad / paresia */}
      <g transform={`translate(0, ${slump * 0.4})`}>
        <rect
          x="335"
          y="830"
          width="76"
          height="410"
          rx="36"
          fill="#1E40AF"
          stroke="#0F172A"
          strokeWidth="9"
          transform={`rotate(${legAngle} 373 840)`}
        />
        <rect
          x="449"
          y="830"
          width="76"
          height="410"
          rx="36"
          fill="#1E40AF"
          stroke="#0F172A"
          strokeWidth="9"
          transform={`rotate(${-legAngle * 0.65} 487 840)`}
        />
        {/* Zapatos */}
        <ellipse
          cx={370 + legAngle * 2.5}
          cy="1250"
          rx="62"
          ry="28"
          fill="#0F172A"
        />
        <ellipse
          cx={488 - legAngle * 1.5}
          cy="1250"
          rx="62"
          ry="28"
          fill="#0F172A"
        />
      </g>

      {/* Torso */}
      <g transform={`translate(0, ${slump * 0.8 + quickPulse * 2})`}>
        <rect
          x="315"
          y="500"
          width="230"
          height="350"
          rx="58"
          fill="#0284C7"
          stroke="#0F172A"
          strokeWidth="9"
        />
        {/* Brazos */}
        <rect
          x="235"
          y="535"
          width="70"
          height="250"
          rx="32"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="8"
          transform={`rotate(${10 + fatigue * 18} 270 550)`}
        />
        <rect
          x="555"
          y="535"
          width="70"
          height="250"
          rx="32"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="8"
          transform={`rotate(${-25 - takingDose * 35 + fatigue * 25} 590 550)`}
        />

        {/* Inhalador de salbutamol en mano */}
        <g transform={`translate(565, ${500 + inhalerLift}) rotate(-28)`}>
          <rect
            x="0"
            y="40"
            width="62"
            height="120"
            rx="16"
            fill="#38BDF8"
            stroke="#0F172A"
            strokeWidth="8"
          />
          <rect
            x="14"
            y="0"
            width="34"
            height="44"
            rx="10"
            fill="#E2E8F0"
            stroke="#0F172A"
            strokeWidth="8"
          />
          <path
            d="M-35 75 L4 65 L4 95 L-35 88 Z"
            fill="#0EA5E9"
            stroke="#0F172A"
            strokeWidth="7"
          />
        </g>
      </g>

      {/* Cabeza de Mateo */}
      <g transform={`translate(0, ${slump + quickPulse * 3})`}>
        <circle cx="430" cy="330" r="145" fill="#FDBA74" stroke="#0F172A" strokeWidth="9" />
        <path
          d="M285 305 C295 160, 565 160, 575 305 C515 240, 345 240, 285 305 Z"
          fill="#1E293B"
          stroke="#0F172A"
          strokeWidth="7"
        />
        <ExpressiveEyes cx={430} cy={325} tired={fatigue} surprised={takingDose > 0.5} />
        <path
          d={
            fatigue > 0.55
              ? "M390 402 Q430 378 470 402"
              : "M392 392 Q430 418 468 392"
          }
          fill="none"
          stroke="#0F172A"
          strokeWidth="8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};

const SalbutamolChemicalArt: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => {
  const frame = useCurrentFrame();
  const wiggle = Math.sin(frame * 0.25) * 10;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale}) rotate(${wiggle})`}>
      {/* Anillo bencénico estilizado con grupo hidroximetilo y cadena amino */}
      <polygon
        points="0,-55 48,-27 48,28 0,56 -48,28 -48,-27"
        fill="#22D3EE"
        stroke="#0F172A"
        strokeWidth="8"
      />
      <circle cx="0" cy="0" r="24" fill="none" stroke="#0F172A" strokeWidth="6" />
      <line x1="48" y1="-27" x2="95" y2="-55" stroke="#F8FAFC" strokeWidth="8" strokeLinecap="round" />
      <circle cx="108" cy="-63" r="18" fill="#F472B6" stroke="#0F172A" strokeWidth="6" />
      <line x1="-48" y1="28" x2="-96" y2="56" stroke="#F8FAFC" strokeWidth="8" strokeLinecap="round" />
      <circle cx="-110" cy="64" r="18" fill="#34D399" stroke="#0F172A" strokeWidth="6" />
      <line x1="0" y1="56" x2="0" y2="108" stroke="#F8FAFC" strokeWidth="8" strokeLinecap="round" />
      <circle cx="0" cy="124" r="20" fill="#FBBF24" stroke="#0F172A" strokeWidth="6" />
    </g>
  );
};

const SodiumPotassiumPumpArt: React.FC<{ activeCycle: number }> = ({ activeCycle }) => {
  const gateOpen = Math.sin(activeCycle * Math.PI * 2);
  const kInX = interpolate(activeCycle, [0, 1], [820, 240], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const naOutX = interpolate(activeCycle, [0, 1], [260, 820], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg width="1080" height="1920" viewBox="0 0 1080 1920">
      {/* Bicapa lipídica con fosfolípidos */}
      <rect x="460" y="240" width="160" height="1440" rx="60" fill="#1E293B" opacity="0.6" />
      {Array.from({ length: 18 }).map((_, idx) => {
        const y = 290 + idx * 74;
        if (Math.abs(y - 960) < 220) return null;
        return (
          <g key={idx}>
            <line x1="480" y1={y} x2="540" y2={y} stroke="#94A3B8" strokeWidth="6" />
            <line x1="600" y1={y} x2="540" y2={y} stroke="#94A3B8" strokeWidth="6" />
            <circle cx="475" cy={y} r="24" fill="#60A5FA" stroke="#0F172A" strokeWidth="6" />
            <circle cx="605" cy={y} r="24" fill="#60A5FA" stroke="#0F172A" strokeWidth="6" />
          </g>
        );
      })}

      {/* Bomba Na+/K+-ATPasa con compuertas y expresión animada */}
      <g transform={`translate(540, 960) scale(${1 + Math.abs(gateOpen) * 0.08})`}>
        <path
          d="M-110 -210 C-30 -240, 30 -240, 110 -210 L135 -60 L90 0 L135 60 L110 210 C30 240, -30 240, -110 210 L-135 60 L-90 0 L-135 -60 Z"
          fill="#F59E0B"
          stroke="#0F172A"
          strokeWidth="10"
        />
        <ellipse cx="0" cy="0" rx="68" ry="125" fill="#090D16" stroke="#0F172A" strokeWidth="7" />
        <ExpressiveEyes cx={0} cy={-25} surprised={gateOpen > 0.3} />
      </g>

      {/* Iones K+ (morados) entrando hacia la célula */}
      {[880, 960, 1040].map((yPos, i) => (
        <circle
          key={`k-${i}`}
          cx={kInX - i * 48}
          cy={yPos}
          r="34"
          fill="#A855F7"
          stroke="#0F172A"
          strokeWidth="6"
        />
      ))}

      {/* Iones Na+ (naranjas) saliendo */}
      {[780, 1140].map((yPos, i) => (
        <circle
          key={`na-${i}`}
          cx={naOutX + i * 44}
          cy={yPos}
          r="28"
          fill="#FB923C"
          stroke="#0F172A"
          strokeWidth="6"
        />
      ))}
    </svg>
  );
};

export const SalbutamolParesia: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Escena 1 (0..270): Mateo inhala, alivio inicial y luego fatiga
  const s1Dose = interpolate(frame, [0, 90, 140], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const s1Fatigue = interpolate(frame, [110, 269], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 2 (270..540): Molécula de salbutamol viaja y encaja en receptor beta-2
  const s2Frame = frame - 270;
  const molX = interpolate(s2Frame, [0, 180], [180, 520], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const molY = interpolate(s2Frame, [0, 180], [560, 960], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const docked = spring({
    frame: Math.max(0, s2Frame - 175),
    fps,
    config: { damping: 10, stiffness: 150 },
  });

  // Escena 3 (540..810): Cascada intracelular rápida Gs -> AC -> AMPc -> PKA
  const s3Frame = frame - 540;
  const stepWave = interpolate(s3Frame, [0, 240], [0, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Escena 4 (810..1140): Bomba Na+/K+-ATPasa activa moviendo iones
  const s4Frame = frame - 810;
  const pumpCycle = (s4Frame % 65) / 65;

  // Escena 5 (1140..1440): Vaciado rápido de K+ extracelular
  const s5Frame = frame - 1140;
  const remainingK = Math.max(1, Math.round(interpolate(s5Frame, [0, 240], [15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })));

  // Escena 6 (1440..1800): Mateo cansado con paresia en las piernas
  const s6Frame = frame - 1440;
  const s6Fatigue = interpolate(s6Frame, [0, 120], [0.75, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#070B16" }}>
      {/* Escena 1: Toma del salbutamol y cansancio posterior */}
      <Sequence from={0} durationInFrames={270}>
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 35%, #1E293B 0%, #070B16 82%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MateoSceneCharacter takingDose={s1Dose} fatigue={s1Fatigue} />
        </AbsoluteFill>
      </Sequence>

      {/* Escena 2: Molécula de salbutamol uniéndose al receptor beta-2 */}
      <Sequence from={270} durationInFrames={270}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #082F49 0%, #070B16 100%)",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <rect x="550" y="220" width="120" height="1480" rx="50" fill="#1E3A8A" opacity="0.65" />
            {Array.from({ length: 18 }).map((_, idx) => {
              const y = 260 + idx * 80;
              return (
                <g key={idx}>
                  <circle cx="565" cy={y} r="24" fill="#38BDF8" stroke="#0F172A" strokeWidth="5" />
                  <circle cx="655" cy={y} r="24" fill="#38BDF8" stroke="#0F172A" strokeWidth="5" />
                </g>
              );
            })}

            {/* Receptor beta-2 con sitio de unión en forma de C */}
            <g transform={`translate(610, 960) scale(${1 + docked * 0.12})`}>
              <path
                d="M-75 -135 C25 -135, 80 -70, 80 0 C80 70, 25 135, -75 135 L-35 70 L-35 -70 Z"
                fill={docked > 0.2 ? "#22D3EE" : "#0284C7"}
                stroke="#0F172A"
                strokeWidth="9"
              />
              <ExpressiveEyes cx={5} cy={-15} surprised={docked > 0.2} />
            </g>

            <SalbutamolChemicalArt x={molX} y={molY} scale={1.45} />
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 3: Cascada intracelular Gs -> AC -> AMPc -> PKA */}
      <Sequence from={540} durationInFrames={270}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #2E1065 0%, #070B16 100%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            {[
              { y: 380, r: 105, fill: "#C084FC" },
              { y: 720, r: 115, fill: "#A855F7" },
              { y: 1060, r: 125, fill: "#E879F9" },
              { y: 1400, r: 135, fill: "#F472B6" },
            ].map((node, idx) => {
              const lit = stepWave >= idx;
              const pulseScale = lit ? 1 + Math.sin(s3Frame * 0.35 - idx) * 0.08 : 0.92;
              return (
                <g key={idx}>
                  {idx < 3 && (
                    <line
                      x1="540"
                      y1={node.y + node.r}
                      x2="540"
                      y2={node.y + 340 - 120}
                      stroke={stepWave > idx + 0.35 ? "#F5D0FE" : "#334155"}
                      strokeWidth="16"
                      strokeLinecap="round"
                    />
                  )}
                  <g transform={`translate(540, ${node.y}) scale(${pulseScale})`}>
                    <circle
                      cx="0"
                      cy="0"
                      r={node.r}
                      fill={lit ? node.fill : "#1E293B"}
                      stroke="#0F172A"
                      strokeWidth="9"
                    />
                    <ExpressiveEyes cx={0} cy={-8} surprised={lit} />
                  </g>
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 4: Bomba Na+/K+-ATPasa activa */}
      <Sequence from={810} durationInFrames={330}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #451A03 0%, #070B16 100%)",
          }}
        >
          <SodiumPotassiumPumpArt activeCycle={pumpCycle} />
        </AbsoluteFill>
      </Sequence>

      {/* Escena 5: Caída de potasio extracelular */}
      <Sequence from={1140} durationInFrames={300}>
        <AbsoluteFill
          style={{
            background: "linear-gradient(180deg, #500724 0%, #070B16 100%)",
          }}
        >
          <svg width="1080" height="1920" viewBox="0 0 1080 1920">
            <rect x="515" y="220" width="50" height="1480" rx="25" fill="#F472B6" opacity="0.45" />
            {Array.from({ length: remainingK }).map((_, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const cx = 640 + col * 135;
              const cy = 480 + row * 155;
              return (
                <g key={idx} transform={`translate(${cx}, ${cy})`}>
                  <circle cx="0" cy="0" r="42" fill="#C084FC" stroke="#0F172A" strokeWidth="7" />
                  <ExpressiveEyes cx={0} cy={-4} tired={0.7} />
                </g>
              );
            })}
            {Array.from({ length: 12 }).map((_, idx) => {
              const col = idx % 3;
              const row = Math.floor(idx / 3);
              const cx = 150 + col * 115;
              const cy = 480 + row * 145;
              return (
                <g key={idx} transform={`translate(${cx}, ${cy})`}>
                  <circle cx="0" cy="0" r="38" fill="#9333EA" stroke="#0F172A" strokeWidth="6" />
                </g>
              );
            })}
          </svg>
        </AbsoluteFill>
      </Sequence>

      {/* Escena 6: Mateo agotado con paresia */}
      <Sequence from={1440} durationInFrames={360}>
        <AbsoluteFill
          style={{
            background: "radial-gradient(circle at 50% 45%, #7F1D1D 0%, #070B16 82%)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <MateoSceneCharacter takingDose={0} fatigue={s6Fatigue} />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
  
