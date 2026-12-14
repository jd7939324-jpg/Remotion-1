import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type SceneProps = {
  stepBadge: string;
  title: string;
  subtitle: string;
  narration: string;
  accentColor: string;
  bgGradient: string;
  children: React.ReactNode;
};

const SceneLayout: React.FC<SceneProps> = ({
  stepBadge,
  title,
  subtitle,
  narration,
  accentColor,
  bgGradient,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const fadeOut = interpolate(frame, [330, 359], [1, 0.25], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: bgGradient,
        fontFamily: "system-ui, -apple-system, sans-serif",
        color: "#F8FAFC",
        padding: 56,
        justifyContent: "space-between",
        opacity: fadeOut,
      }}
    >
      {/* Encabezado y etiqueta en pantalla */}
      <div
        style={{
          transform: `translateY(${interpolate(enter, [0, 1], [-30, 0])}px)`,
          opacity: enter,
        }}
      >
        <div
          style={{
            display: "inline-block",
            backgroundColor: accentColor,
            color: "#090D16",
            fontWeight: 800,
            fontSize: 28,
            padding: "10px 22px",
            borderRadius: 999,
            marginBottom: 20,
            letterSpacing: 0.4,
          }}
        >
          {stepBadge}
        </div>

        <h1
          style={{
            fontSize: 54,
            lineHeight: 1.12,
            margin: "0 0 14px 0",
            fontWeight: 900,
          }}
        >
          {title}
        </h1>

        <div
          style={{
            fontSize: 32,
            color: "#E2E8F0",
            backgroundColor: "rgba(15, 23, 42, 0.65)",
            border: `2px solid ${accentColor}`,
            borderRadius: 20,
            padding: "14px 22px",
            fontWeight: 700,
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Escenario animado central */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${interpolate(enter, [0, 1], [0.92, 1])})`,
        }}
      >
        {children}
      </div>

      {/* Locución / subtítulo narrativo inferior */}
      <div
        style={{
          backgroundColor: "rgba(2, 6, 23, 0.84)",
          borderLeft: `8px solid ${accentColor}`,
          borderRadius: 24,
          padding: "26px 30px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 33,
            lineHeight: 1.38,
            color: "#F1F5F9",
            fontWeight: 500,
          }}
        >
          {narration}
        </p>
      </div>
    </AbsoluteFill>
  );
};

const MateoCharacter: React.FC<{
  mood: "relief-weak" | "weak";
  energyPercent: number;
}> = ({ mood, energyPercent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bounce = Math.sin((frame / fps) * Math.PI * 2) * 8;
  const legDroop = mood === "weak" ? 12 : 6;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <svg width="360" height="440" viewBox="0 0 360 440">
        {/* Cabeza de Mateo */}
        <circle
          cx="180"
          cy="115"
          r="68"
          fill="#FDBA74"
          stroke="#0F172A"
          strokeWidth="6"
          transform={`translate(0, ${bounce * 0.5})`}
        />
        {/* Cabello */}
        <path
          d="M112 105 C115 45, 245 45, 248 105 C220 75, 140 75, 112 105 Z"
          fill="#1E293B"
          transform={`translate(0, ${bounce * 0.5})`}
        />
        {/* Ojos */}
        <circle cx="155" cy="115" r="9" fill="#0F172A" transform={`translate(0, ${bounce * 0.5})`} />
        <circle cx="205" cy="115" r="9" fill="#0F172A" transform={`translate(0, ${bounce * 0.5})`} />
        {/* Boca */}
        {mood === "relief-weak" ? (
          <path
            d="M158 145 Q180 160 202 145"
            fill="none"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`translate(0, ${bounce * 0.5})`}
          />
        ) : (
          <path
            d="M158 152 Q180 138 202 152"
            fill="none"
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
            transform={`translate(0, ${bounce * 0.5})`}
          />
        )}

        {/* Torso */}
        <rect
          x="125"
          y="188"
          width="110"
          height="125"
          rx="26"
          fill="#38BDF8"
          stroke="#0F172A"
          strokeWidth="6"
          transform={`translate(0, ${bounce * 0.3})`}
        />
        <text
          x="180"
          y="255"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="24"
          fontWeight="900"
        >
          MATEO
        </text>

        {/* Piernas con sensación de pesadez / paresia */}
        <rect
          x="135"
          y="310"
          width="32"
          height="105"
          rx="14"
          fill="#1E3A8A"
          stroke="#0F172A"
          strokeWidth="6"
          transform={`rotate(${legDroop} 151 310)`}
        />
        <rect
          x="193"
          y="310"
          width="32"
          height="105"
          rx="14"
          fill="#1E3A8A"
          stroke="#0F172A"
          strokeWidth="6"
          transform={`rotate(${-legDroop} 209 310)`}
        />
      </svg>

      {/* Barra de fuerza muscular */}
      <div
        style={{
          width: 420,
          backgroundColor: "#0F172A",
          borderRadius: 18,
          padding: 12,
          border: "2px solid #475569",
          marginTop: 12,
        }}
      >
        <div style={{ fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
          Fuerza en piernas: {Math.round(energyPercent)}%
        </div>
        <div
          style={{
            width: "100%",
            height: 26,
            backgroundColor: "#1E293B",
            borderRadius: 12,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.max(8, Math.min(100, energyPercent))}%`,
              height: "100%",
              backgroundColor: energyPercent > 50 ? "#22C55E" : "#EF4444",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export const SalbutamolParesia: React.FC = () => {
  const frame = useCurrentFrame();

  const scene1Energy = interpolate(frame, [0, 359], [85, 42], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scene4KOutside = interpolate(frame % 360, [0, 359], [90, 30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scene5Excitability = interpolate(frame % 360, [0, 359], [85, 28], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scene6Strength = interpolate(frame % 360, [0, 359], [65, 22], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cascadeStep = Math.floor(((frame % 360) / 360) * 4);

  return (
    <AbsoluteFill style={{ backgroundColor: "#020617" }}>
      {/* Escena 1: El gancho (0:00 - 0:12) */}
      <Sequence from={0} durationInFrames={360}>
        <SceneLayout
          stepBadge="HISTORIA DE MATEO • INICIO"
          title="Respira mejor, pero siente las piernas apagadas"
          subtitle="Salbutamol -> ¿Por qué debilidad muscular (paresia)?"
          narration="Mateo usa salbutamol para frenar una crisis respiratoria. El aire entra mejor, pero horas después siente las piernas pesadas y débiles, como si le hubieran bajado el interruptor."
          accentColor="#38BDF8"
          bgGradient="linear-gradient(180deg, #0F172A 0%, #1E293B 100%)"
        >
          <MateoCharacter mood="relief-weak" energyPercent={scene1Energy} />
        </SceneLayout>
      </Sequence>

      {/* Escena 2: Receptor beta-2 en músculo esquelético (0:12 - 0:24) */}
      <Sequence from={360} durationInFrames={360}>
        <SceneLayout
          stepBadge="PASO 1 • RECEPTOR β₂"
          title="El salbutamol llega al músculo esquelético"
          subtitle="1. Unión a receptor β₂ en músculo esquelético"
          narration="Paso uno: el salbutamol es un agonista beta-2-adrenérgico. Además de actuar en los bronquios, circula en sangre y se une a receptores beta-2 presentes en la membrana del músculo esquelético."
          accentColor="#22D3EE"
          bgGradient="linear-gradient(180deg, #082F49 0%, #0F172A 100%)"
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#0284C7",
                padding: "28px 42px",
                borderRadius: 28,
                fontSize: 38,
                fontWeight: 800,
                marginBottom: 26,
              }}
            >
              Molécula de Salbutamol
            </div>
            <div style={{ fontSize: 44, marginBottom: 26 }}>⬇️ se une a ⬇️</div>
            <div
              style={{
                backgroundColor: "#164E63",
                border: "4px solid #22D3EE",
                padding: "32px 46px",
                borderRadius: 28,
                fontSize: 40,
                fontWeight: 900,
              }}
            >
              Receptor β₂ (Fibra muscular)
            </div>
          </div>
        </SceneLayout>
      </Sequence>

      {/* Escena 3: Cascada Gs -> AC -> AMPc -> PKA (0:24 - 0:36) */}
      <Sequence from={720} durationInFrames={360}>
        <SceneLayout
          stepBadge="PASO 2 • SEÑAL INTRACELULAR"
          title="Se enciende la cascada dentro de la célula"
          subtitle="2. Cascada Gs -> AC -> AMPc -> PKA"
          narration="Paso dos: al activarse el receptor beta-2, estimula la proteína Gs, esta activa la adenilato ciclasa, sube el AMPc intracelular y se activa la proteína cinasa A, o PKA."
          accentColor="#A855F7"
          bgGradient="linear-gradient(180deg, #2E1065 0%, #0F172A 100%)"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%" }}>
            {[
              "1. Proteína Gs activada",
              "2. Adenilato ciclasa (AC)",
              "3. Aumento de AMPc",
              "4. Activación de PKA",
            ].map((item, idx) => {
              const active = idx <= cascadeStep;
              return (
                <div
                  key={item}
                  style={{
                    padding: "24px 32px",
                    borderRadius: 22,
                    fontSize: 36,
                    fontWeight: 800,
                    backgroundColor: active ? "#7E22CE" : "#1E293B",
                    border: active ? "3px solid #E9D5FF" : "2px solid #334155",
                    opacity: active ? 1 : 0.45,
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>
        </SceneLayout>
      </Sequence>

      {/* Escena 4: Bomba Na+/K+-ATPasa mete K+ a la célula (0:36 - 0:48) */}
      <Sequence from={1080} durationInFrames={360}>
        <SceneLayout
          stepBadge="PASO 3 • BOMBA Na⁺/K⁺-ATPasa"
          title="La bomba mete potasio hacia el interior celular"
          subtitle="3. Bomba Na⁺/K⁺-ATPasa activa -> entra K⁺ a la célula"
          narration="Paso tres: el estímulo beta-2 acelera la bomba sodio-potasio-ATPasa en la membrana muscular. La bomba introduce potasio desde el exterior hacia adentro de la célula."
          accentColor="#F59E0B"
          bgGradient="linear-gradient(180deg, #451A03 0%, #0F172A 100%)"
        >
          <div style={{ width: "100%", textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#D97706",
                color: "#090D16",
                padding: "28px 36px",
                borderRadius: 26,
                fontSize: 38,
                fontWeight: 900,
                marginBottom: 32,
              }}
            >
              Bomba Na⁺/K⁺-ATPasa acelerada
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 14 }}>
              Potasio (K⁺) disponible fuera de la célula: {Math.round(scene4KOutside)}%
            </div>
            <div
              style={{
                width: "100%",
                height: 30,
                backgroundColor: "#1E293B",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${scene4KOutside}%`,
                  height: "100%",
                  backgroundColor: "#FBBF24",
                }}
              />
            </div>
          </div>
        </SceneLayout>
      </Sequence>

      {/* Escena 5: Cae el K+ extracelular y cambia la excitabilidad (0:48 - 1:00) */}
      <Sequence from={1440} durationInFrames={360}>
        <SceneLayout
          stepBadge="PASO 4 • POTENCIAL DE MEMBRANA"
          title="Baja el potasio en sangre y cambia la excitabilidad"
          subtitle="4. Baja el K⁺ extracelular -> cambia el potencial de membrana"
          narration="Paso cuatro: al entrar potasio a las células, baja su nivel extracelular (hipopotasemia). Ese cambio altera el gradiente de potasio y modifica la excitabilidad eléctrica de la fibra muscular."
          accentColor="#EC4899"
          bgGradient="linear-gradient(180deg, #500724 0%, #0F172A 100%)"
        >
          <div style={{ width: "100%", textAlign: "center" }}>
            <div
              style={{
                backgroundColor: "#BE185D",
                padding: "26px 34px",
                borderRadius: 24,
                fontSize: 38,
                fontWeight: 900,
                marginBottom: 28,
              }}
            >
              Hipopotasemia (↓ K⁺ extracelular)
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, marginBottom: 14 }}>
              Capacidad de respuesta eléctrica: {Math.round(scene5Excitability)}%
            </div>
            <div
              style={{
                width: "100%",
                height: 30,
                backgroundColor: "#1E293B",
                borderRadius: 14,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${scene5Excitability}%`,
                  height: "100%",
                  backgroundColor: "#F472B6",
                }}
              />
            </div>
          </div>
        </SceneLayout>
      </Sequence>

      {/* Escena 6: Aparece la paresia y relevancia clínica (1:00 - 1:15) */}
      <Sequence from={1800} durationInFrames={450}>
        <SceneLayout
          stepBadge="PASO 5 • PARESIA Y CLÍNICA"
          title="Llega la señal, pero la contracción sale débil"
          subtitle="5. Respuesta contráctil disminuida = PARESIA"
          narration="Paso cinco: cuando llega el impulso nervioso, el músculo responde con menor fuerza y aparece la paresia. Clínicamente, requiere evaluación médica y vigilar el ritmo cardíaco ante hipopotasemia."
          accentColor="#EF4444"
          bgGradient="linear-gradient(180deg, #450A0A 0%, #0F172A 100%)"
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <MateoCharacter mood="weak" energyPercent={scene6Strength} />
            <div
              style={{
                marginTop: 22,
                backgroundColor: "rgba(127, 29, 29, 0.85)",
                border: "2px solid #FCA5A5",
                borderRadius: 18,
                padding: "16px 24px",
                fontSize: 27,
                textAlign: "center",
              }}
            >
              Relevancia clínica: evaluar K⁺ sérico y riesgo de arritmias.
            </div>
          </div>
        </SceneLayout>
      </Sequence>

      {/* Escena 7: Cierre lógico y síntesis (1:15 - 1:30) */}
      <Sequence from={2250} durationInFrames={450}>
        <SceneLayout
          stepBadge="CIERRE • SÍNTESIS FISIOLÓGICA"
          title="El recorrido completo de la paresia por salbutamol"
          subtitle="Receptor β₂ -> Bomba Na⁺/K⁺-ATPasa -> Entra K⁺ -> Paresia"
          narration="En resumen: el salbutamol activa receptores beta-2, eleva AMPc y PKA, impulsa la bomba Na+/K+-ATPasa para meter potasio a la célula y, al caer el potasio extracelular, genera paresia."
          accentColor="#22C55E"
          bgGradient="linear-gradient(180deg, #052E16 0%, #0F172A 100%)"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%" }}>
            {[
              "1. Salbutamol se une a receptor β₂ muscular",
              "2. Cascada Gs -> AC -> AMPc -> PKA",
              "3. Bomba Na⁺/K⁺-ATPasa mete K⁺ -> baja K⁺ externo",
              "4. Altera excitabilidad -> PARESIA (vigilar clínica y ECG)",
            ].map((line) => (
              <div
                key={line}
                style={{
                  backgroundColor: "#14532D",
                  border: "2px solid #4ADE80",
                  borderRadius: 20,
                  padding: "22px 28px",
                  fontSize: 33,
                  fontWeight: 800,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </SceneLayout>
      </Sequence>
    </AbsoluteFill>
  );
};
             
