import React from "react";
import { CHRISTMAS_EDITION_ENABLED } from "@/config/season";

export type SeasonalLightsVariant = "hero" | "section" | "footer";

interface LightParticle {
  id: string;
  left: string;
  top: string;
  size: number;
  delay: string;
  duration: string;
  kind: "mote" | "bokeh";
  opacity: number;
}

const HERO_PARTICLES: LightParticle[] = [
  { id: "h1", left: "8%", top: "22%", size: 3, delay: "0s", duration: "7.2s", kind: "mote", opacity: 0.78 },
  { id: "h2", left: "16%", top: "68%", size: 2.5, delay: "1.4s", duration: "8.6s", kind: "mote", opacity: 0.65 },
  { id: "h3", left: "23%", top: "34%", size: 16, delay: "0.8s", duration: "11.5s", kind: "bokeh", opacity: 0.24 },
  { id: "h4", left: "29%", top: "18%", size: 3.5, delay: "2.1s", duration: "6.8s", kind: "mote", opacity: 0.85 },
  { id: "h5", left: "37%", top: "76%", size: 2.5, delay: "3.2s", duration: "9.1s", kind: "mote", opacity: 0.58 },
  { id: "h6", left: "44%", top: "14%", size: 2.5, delay: "0.6s", duration: "7.9s", kind: "mote", opacity: 0.72 },
  { id: "h7", left: "51%", top: "24%", size: 22, delay: "1.8s", duration: "12.8s", kind: "bokeh", opacity: 0.2 },
  { id: "h8", left: "58%", top: "16%", size: 4, delay: "0.3s", duration: "6.4s", kind: "mote", opacity: 0.9 },
  { id: "h9", left: "64%", top: "72%", size: 3, delay: "2.7s", duration: "8.4s", kind: "mote", opacity: 0.62 },
  { id: "h10", left: "71%", top: "28%", size: 14, delay: "3.5s", duration: "10.6s", kind: "bokeh", opacity: 0.24 },
  { id: "h11", left: "76%", top: "19%", size: 3, delay: "1.1s", duration: "7.5s", kind: "mote", opacity: 0.82 },
  { id: "h12", left: "83%", top: "54%", size: 2.5, delay: "2.4s", duration: "9.3s", kind: "mote", opacity: 0.68 },
  { id: "h13", left: "88%", top: "26%", size: 3.5, delay: "0.9s", duration: "6.9s", kind: "mote", opacity: 0.86 },
  { id: "h14", left: "92%", top: "74%", size: 18, delay: "4.1s", duration: "12.2s", kind: "bokeh", opacity: 0.22 },
  { id: "h15", left: "12%", top: "48%", size: 12, delay: "2.9s", duration: "10.8s", kind: "bokeh", opacity: 0.2 },
  { id: "h16", left: "67%", top: "42%", size: 2.5, delay: "3.8s", duration: "7.6s", kind: "mote", opacity: 0.6 },
  { id: "h17", left: "34%", top: "28%", size: 2, delay: "4.4s", duration: "8.2s", kind: "mote", opacity: 0.7 },
  { id: "h18", left: "80%", top: "38%", size: 3, delay: "1.7s", duration: "7.1s", kind: "mote", opacity: 0.74 },
];

const SECTION_PARTICLES: LightParticle[] = [
  { id: "s1", left: "6%", top: "16%", size: 3, delay: "0.2s", duration: "8.2s", kind: "mote", opacity: 0.68 },
  { id: "s2", left: "14%", top: "78%", size: 14, delay: "1.6s", duration: "12.4s", kind: "bokeh", opacity: 0.22 },
  { id: "s3", left: "26%", top: "11%", size: 2.5, delay: "2.5s", duration: "7.6s", kind: "mote", opacity: 0.62 },
  { id: "s4", left: "46%", top: "20%", size: 3, delay: "0.9s", duration: "9.2s", kind: "mote", opacity: 0.56 },
  { id: "s5", left: "58%", top: "84%", size: 2.5, delay: "3.1s", duration: "8.8s", kind: "mote", opacity: 0.6 },
  { id: "s6", left: "72%", top: "14%", size: 18, delay: "1.1s", duration: "11.8s", kind: "bokeh", opacity: 0.22 },
  { id: "s7", left: "81%", top: "26%", size: 3.5, delay: "0.4s", duration: "6.9s", kind: "mote", opacity: 0.76 },
  { id: "s8", left: "89%", top: "18%", size: 2.5, delay: "2.2s", duration: "7.8s", kind: "mote", opacity: 0.7 },
  { id: "s9", left: "93%", top: "64%", size: 3, delay: "1.8s", duration: "8.5s", kind: "mote", opacity: 0.64 },
  { id: "s10", left: "38%", top: "88%", size: 12, delay: "3.6s", duration: "11.2s", kind: "bokeh", opacity: 0.18 },
  { id: "s11", left: "65%", top: "48%", size: 2.5, delay: "2.9s", duration: "9.4s", kind: "mote", opacity: 0.52 },
  { id: "s12", left: "90%", top: "40%", size: 14, delay: "0.7s", duration: "10.9s", kind: "bokeh", opacity: 0.2 },
];

const FOOTER_PARTICLES: LightParticle[] = [
  { id: "f1", left: "14%", top: "32%", size: 2.5, delay: "0.3s", duration: "7.4s", kind: "mote", opacity: 0.72 },
  { id: "f2", left: "24%", top: "68%", size: 10, delay: "1.5s", duration: "10.6s", kind: "bokeh", opacity: 0.24 },
  { id: "f3", left: "36%", top: "24%", size: 3, delay: "2.4s", duration: "8.1s", kind: "mote", opacity: 0.66 },
  { id: "f4", left: "62%", top: "22%", size: 2.5, delay: "0.9s", duration: "7.2s", kind: "mote", opacity: 0.74 },
  { id: "f5", left: "75%", top: "64%", size: 12, delay: "2.1s", duration: "11.4s", kind: "bokeh", opacity: 0.24 },
  { id: "f6", left: "84%", top: "30%", size: 3, delay: "1.2s", duration: "6.8s", kind: "mote", opacity: 0.8 },
  { id: "f7", left: "49%", top: "18%", size: 2, delay: "3.0s", duration: "8.6s", kind: "mote", opacity: 0.58 },
];

const VARIANT_MAP: Record<SeasonalLightsVariant, LightParticle[]> = {
  hero: HERO_PARTICLES,
  section: SECTION_PARTICLES,
  footer: FOOTER_PARTICLES,
};

interface SeasonalLightsProps {
  variant: SeasonalLightsVariant;
  enabled?: boolean;
}

/**
 * Camada atmosférica leve de pontos de luz e bokeh dourado suave para a edição de dezembro.
 * Animada apenas via transform/opacity na GPU e desativada quando prefers-reduced-motion está ativo.
 */
export default function SeasonalLights({
  variant,
  enabled = CHRISTMAS_EDITION_ENABLED,
}: SeasonalLightsProps) {
  if (!enabled) {
    return null;
  }

  const particles = VARIANT_MAP[variant];

  return (
    <div
      className={`seasonal-lights seasonal-lights-${variant}`}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <span
          key={particle.id}
          className={`seasonal-light seasonal-light-${particle.kind}`}
          style={
            {
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
              "--light-peak-opacity": particle.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
