"use client";

import React, { useEffect, useRef } from "react";
import { CHRISTMAS_EDITION_ENABLED } from "@/config/season";

export type LightFieldVariant = "hero" | "section";

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  phaseSpeed: number;
  kind: "mote" | "bokeh" | "burst";
  life?: number;
  maxLife?: number;
}

interface InteractiveLightFieldProps {
  variant: LightFieldVariant;
  intensity?: number;
  enabled?: boolean;
}

/**
 * Campo interativo de partículas douradas e foco suave de luz quente em Canvas 2D.
 * Reage suavemente ao cursor (vento sutil e halo quente) e libera micro-faíscas ao clicar/tocar.
 * Respeita prefers-reduced-motion e tema claro/escuro automaticamente.
 */
export default function InteractiveLightField({
  variant,
  intensity = 1,
  enabled = CHRISTMAS_EDITION_ENABLED,
}: InteractiveLightFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let width = parent.clientWidth || 800;
    let height = parent.clientHeight || 600;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = parent.clientWidth || 800;
      height = parent.clientHeight || 600;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const baseCount = variant === "hero" ? 34 : 24;
    const embers: Ember[] = [];

    // Deterministic seeded PRNG so particle distribution feels organic and balanced
    let seed = variant === "hero" ? 1225 : 2512;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };

    for (let i = 0; i < baseCount; i++) {
      const isBokeh = i % 6 === 0;
      embers.push({
        x: nextRand() * width,
        y: nextRand() * height,
        vx: (nextRand() - 0.5) * 0.16,
        vy: -(0.12 + nextRand() * 0.26),
        radius: isBokeh ? 7 + nextRand() * 11 : 1.1 + nextRand() * 2.1,
        baseAlpha: isBokeh
          ? 0.08 + nextRand() * 0.1
          : 0.35 + nextRand() * 0.5,
        phase: nextRand() * Math.PI * 2,
        phaseSpeed: 0.012 + nextRand() * 0.02,
        kind: isBokeh ? "bokeh" : "mote",
      });
    }

    const pointer = {
      x: -9999,
      y: -9999,
      smoothX: -9999,
      smoothY: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const spawnBurst = (clientX: number, clientY: number) => {
      if (reduceMotionQuery.matches) return;
      const rect = parent.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      // Cap total burst particles so rapid clicks stay featherlight
      if (embers.length > baseCount + 42) return;

      for (let i = 0; i < 7; i++) {
        const angle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const speed = 0.55 + Math.random() * 1.15;
        embers.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.35,
          radius: 1.2 + Math.random() * 2.1,
          baseAlpha: 0.85,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.04,
          kind: "burst",
          life: 0,
          maxLife: 48 + Math.random() * 34,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      const inside = nx >= 0 && ny >= 0 && nx <= rect.width && ny <= rect.height;

      if (!inside) {
        pointer.active = false;
        return;
      }

      if (!pointer.active) {
        pointer.smoothX = nx;
        pointer.smoothY = ny;
      }
      pointer.vx = Math.max(-18, Math.min(18, nx - pointer.x));
      pointer.vy = Math.max(-18, Math.min(18, ny - pointer.y));
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      // Avoid interfering with interactive links/buttons while still allowing ambient taps
      const target = e.target as HTMLElement | null;
      if (target && target.closest("a, button, input, label")) return;
      spawnBurst(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    parent.addEventListener("pointerdown", onPointerDown, { passive: true });
    parent.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(parent);
    } else {
      window.addEventListener("resize", resize);
    }

    const isDarkSurface = () =>
      variant === "hero" || document.body.classList.contains("dark-mode");

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkSurface();
      for (const e of embers) {
        if (e.kind === "burst") continue;
        const alpha = e.baseAlpha * (dark ? 0.55 : 0.42);
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius * 2.2);
        if (dark) {
          grad.addColorStop(0, `rgba(255, 248, 220, ${alpha})`);
          grad.addColorStop(0.5, `rgba(232, 198, 122, ${alpha * 0.55})`);
          grad.addColorStop(1, "rgba(232, 198, 122, 0)");
        } else {
          grad.addColorStop(0, `rgba(186, 138, 40, ${alpha * 0.85})`);
          grad.addColorStop(0.55, `rgba(196, 150, 56, ${alpha * 0.35})`);
          grad.addColorStop(1, "rgba(196, 150, 56, 0)");
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduceMotionQuery.matches) {
      drawStaticFrame();
      return () => {
        window.removeEventListener("pointermove", onPointerMove);
        parent.removeEventListener("pointerdown", onPointerDown);
        parent.removeEventListener("pointerleave", onPointerLeave);
        resizeObserver?.disconnect();
        window.removeEventListener("resize", resize);
      };
    }

    let rafId = 0;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDarkSurface();
      const boost = Math.max(0.85, Math.min(1.45, intensityRef.current));

      // Smooth trailing warm candlelight halo behind pointer
      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.12;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.12;
        pointer.vx *= 0.86;
        pointer.vy *= 0.86;

        const haloRadius = variant === "hero" ? 210 : 180;
        const haloAlpha = (dark ? 0.11 : 0.085) * boost;
        const halo = ctx.createRadialGradient(
          pointer.smoothX,
          pointer.smoothY,
          0,
          pointer.smoothX,
          pointer.smoothY,
          haloRadius
        );
        halo.addColorStop(0, `rgba(236, 198, 114, ${haloAlpha})`);
        halo.addColorStop(0.45, `rgba(226, 186, 98, ${haloAlpha * 0.36})`);
        halo.addColorStop(1, "rgba(226, 186, 98, 0)");
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.smoothX, pointer.smoothY, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.phase += e.phaseSpeed;

        if (e.kind === "burst") {
          e.life = (e.life ?? 0) + 1;
          e.x += e.vx;
          e.y += e.vy;
          e.vx *= 0.97;
          e.vy = e.vy * 0.98 - 0.012;
          const progress = e.life / (e.maxLife ?? 60);
          if (progress >= 1) {
            embers.splice(i, 1);
            continue;
          }
          const alpha = (1 - progress) * e.baseAlpha;
          const r = e.radius * (1.2 - progress * 0.45);
          const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r * 2.6);
          if (dark) {
            grad.addColorStop(0, `rgba(255, 250, 226, ${alpha})`);
            grad.addColorStop(0.45, `rgba(240, 204, 122, ${alpha * 0.6})`);
            grad.addColorStop(1, "rgba(240, 204, 122, 0)");
          } else {
            grad.addColorStop(0, `rgba(176, 126, 30, ${alpha * 0.9})`);
            grad.addColorStop(0.5, `rgba(204, 156, 56, ${alpha * 0.45})`);
            grad.addColorStop(1, "rgba(204, 156, 56, 0)");
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(e.x, e.y, r * 2.6, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }

        // Gentle organic sway + subtle pointer breeze reaction
        let windX = Math.sin(e.phase * 0.7) * 0.14;
        let windY = 0;

        if (pointer.active) {
          const dx = e.x - pointer.smoothX;
          const dy = e.y - pointer.smoothY;
          const distSq = dx * dx + dy * dy;
          const influenceRadius = 155;
          if (distSq < influenceRadius * influenceRadius && distSq > 4) {
            const factor = 1 - Math.sqrt(distSq) / influenceRadius;
            windX += pointer.vx * 0.045 * factor + (dx / Math.sqrt(distSq)) * 0.14 * factor;
            windY += pointer.vy * 0.045 * factor - 0.12 * factor;
          }
        }

        e.x += e.vx + windX;
        e.y += e.vy + windY;

        // Wrap gracefully around edges
        const pad = e.radius * 3 + 12;
        if (e.y < -pad) {
          e.y = height + pad;
          e.x = nextRand() * width;
        }
        if (e.x < -pad) e.x = width + pad;
        if (e.x > width + pad) e.x = -pad;

        const twinkle = 0.48 + 0.52 * Math.sin(e.phase);
        const proximityBoost = pointer.active
          ? Math.max(
              0,
              1 -
                Math.hypot(e.x - pointer.smoothX, e.y - pointer.smoothY) / 180
            ) * 0.35
          : 0;
        const alpha = Math.min(
          0.95,
          (e.baseAlpha * twinkle + proximityBoost) * boost
        );

        const glowScale = e.kind === "bokeh" ? 1.8 : 2.8;
        const r = e.radius * glowScale;
        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, r);

        if (dark) {
          if (e.kind === "bokeh") {
            grad.addColorStop(0, `rgba(244, 212, 138, ${alpha * 0.85})`);
            grad.addColorStop(0.55, `rgba(226, 194, 117, ${alpha * 0.28})`);
            grad.addColorStop(1, "rgba(226, 194, 117, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 250, 230, ${alpha})`);
            grad.addColorStop(0.42, `rgba(240, 206, 128, ${alpha * 0.62})`);
            grad.addColorStop(1, "rgba(240, 206, 128, 0)");
          }
        } else {
          if (e.kind === "bokeh") {
            grad.addColorStop(0, `rgba(208, 160, 62, ${alpha * 0.45})`);
            grad.addColorStop(0.6, `rgba(208, 160, 62, ${alpha * 0.12})`);
            grad.addColorStop(1, "rgba(208, 160, 62, 0)");
          } else {
            grad.addColorStop(0, `rgba(182, 132, 34, ${alpha * 0.82})`);
            grad.addColorStop(0.5, `rgba(208, 160, 62, ${alpha * 0.36})`);
            grad.addColorStop(1, "rgba(208, 160, 62, 0)");
          }
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      parent.removeEventListener("pointerdown", onPointerDown);
      parent.removeEventListener("pointerleave", onPointerLeave);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [enabled, variant]);

  if (!enabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className={`interactive-light-field interactive-light-field-${variant}`}
      aria-hidden="true"
    />
  );
}
