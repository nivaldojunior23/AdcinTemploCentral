"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  CHRISTMAS_EDITION,
  CHRISTMAS_EDITION_ENABLED,
} from "@/config/season";
import InteractiveLightField from "./InteractiveLightField";

interface ChristmasMeaningProps {
  enabled?: boolean;
}

export default function ChristmasMeaning({
  enabled = CHRISTMAS_EDITION_ENABLED,
}: ChristmasMeaningProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [litPillars, setLitPillars] = useState<number[]>([0]);
  const [beamPulse, setBeamPulse] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const cantataGlowRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Spring-driven pointer physics for subtle manger depth & candlelight (zero React re-renders)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 120, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 120, damping: 22 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-2.4, 2.4]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [2.4, -2.4]);

  if (!enabled) {
    return null;
  }

  const pillars = CHRISTMAS_EDITION.pillars;
  const activePillar = pillars[activeIndex];
  const total = pillars.length;
  const litCount = litPillars.length;
  const allLit = litCount === total;
  const lightIntensity = 0.92 + (litCount / total) * 0.42;

  const campaignCards = CHRISTMAS_EDITION.campaignCards;
  const activeCard = campaignCards[cardIndex];
  const totalCards = campaignCards.length;

  const stepCard = (delta: number) => {
    setCardIndex((prev) => ((prev + delta) % totalCards + totalCards) % totalCards);
  };

  const selectIndex = (nextIndex: number) => {
    const normalized = ((nextIndex % total) + total) % total;
    setActiveIndex(normalized);
    setLitPillars((prev) =>
      prev.includes(normalized) ? prev : [...prev, normalized]
    );
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex: number | null = null;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      targetIndex = (index + 1) % total;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      targetIndex = (index - 1 + total) % total;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = total - 1;
    }

    if (targetIndex !== null) {
      e.preventDefault();
      selectIndex(targetIndex);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  const handleFramePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const frame = frameRef.current;
    if (!frame) return;

    const rect = frame.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);

    if (spotlightRef.current) {
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      spotlightRef.current.style.opacity = "1";
      spotlightRef.current.style.transform = `translate3d(${px - 150}px, ${py - 150}px, 0)`;
    }
  };

  const handleFramePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  const handleFrameTap = () => {
    if (shouldReduceMotion) return;
    setBeamPulse(true);
    window.setTimeout(() => setBeamPulse(false), 650);
  };

  const handleCantataPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const glow = cantataGlowRef.current;
    if (!glow) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    glow.style.opacity = "1";
    glow.style.transform = `translate3d(${px - 180}px, ${py - 140}px, 0)`;
  };

  const handleCantataPointerLeave = () => {
    if (cantataGlowRef.current) {
      cantataGlowRef.current.style.opacity = "0";
    }
  };

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="significado-do-natal"
      className="christmas-section"
      aria-labelledby="christmas-heading"
    >
      <div className="christmas-ambient" aria-hidden="true" />
      <InteractiveLightField
        variant="section"
        intensity={lightIntensity}
        enabled={enabled}
      />

      <div className="container christmas-container">
        <div className="christmas-layout">
          {/* Left column: interactive fine-art manger photograph + 4 minimalist lights */}
          <motion.div
            className="christmas-visual-col"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="christmas-visual-stage">
              <motion.div
                ref={frameRef}
                className={`christmas-visual-frame ${allLit ? "is-radiant" : ""} ${
                  beamPulse ? "is-pulsing" : ""
                }`}
                style={
                  shouldReduceMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformPerspective: 1000,
                      }
                }
                onPointerMove={handleFramePointerMove}
                onPointerLeave={handleFramePointerLeave}
                onClick={handleFrameTap}
              >
                <Image
                  src={CHRISTMAS_EDITION.mangerImage}
                  alt={CHRISTMAS_EDITION.mangerAlt}
                  fill
                  sizes="(max-width: 960px) 100vw, 46vw"
                  className="christmas-manger-img"
                  priority={false}
                />
                <div className="christmas-manger-grain" aria-hidden="true" />
                <div className="christmas-manger-corners" aria-hidden="true">
                  <span className="manger-corner manger-corner-tl">TEMP. DE</span>
                  <span className="manger-corner manger-corner-tr">NATAL</span>
                  <span className="manger-corner manger-corner-bl">NATAL</span>
                  <span className="manger-corner manger-corner-br">TEMP. DE</span>
                </div>
                <div
                  className="christmas-manger-beam-glow"
                  style={{ opacity: 0.55 + (litCount / total) * 0.45 }}
                  aria-hidden="true"
                />
                <div
                  ref={spotlightRef}
                  className="christmas-manger-spotlight"
                  aria-hidden="true"
                />
                <div className="christmas-manger-dust" aria-hidden="true">
                  <span className="manger-speck manger-speck-1" />
                  <span className="manger-speck manger-speck-2" />
                  <span className="manger-speck manger-speck-3" />
                  <span className="manger-speck manger-speck-4" />
                  <span className="manger-speck manger-speck-5" />
                </div>
              </motion.div>

              {/* Minimalist interactive 4-light progression bar beneath the manger */}
              <div className="christmas-lights-bar">
                <div
                  className="christmas-candles"
                  role="group"
                  aria-label="As quatro luzes do verdadeiro Natal"
                >
                  {pillars.map((pillar, index) => {
                    const isLit = litPillars.includes(index);
                    const isCurrent = index === activeIndex;
                    return (
                      <button
                        key={pillar.id}
                        type="button"
                        onClick={() => selectIndex(index)}
                        className={`christmas-candle-btn ${isLit ? "is-lit" : ""} ${
                          isCurrent ? "is-current" : ""
                        }`}
                        aria-label={`Acender luz ${index + 1}: ${pillar.title}`}
                        aria-pressed={isLit}
                        title={`${pillar.title}: ${pillar.subtitle}`}
                      >
                        <span className="candle-halo" aria-hidden="true" />
                        <span className="candle-flame" aria-hidden="true" />
                        <span className="candle-stem" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <p className={`christmas-lights-status ${allLit ? "is-complete" : ""}`}>
                  {allLit
                    ? CHRISTMAS_EDITION.allLitMessage
                    : `${litCount} de ${total} luzes acesas`}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right column: editorial thesis, minimal underline tabs, and reflection */}
          <motion.div
            className="christmas-content-col"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="christmas-label">
              <span className="christmas-label-rule" aria-hidden="true" />
              <span>{CHRISTMAS_EDITION.sectionLabel}</span>
            </div>

            <h2 id="christmas-heading" className="christmas-heading">
              {CHRISTMAS_EDITION.headlineLead}
              <span className="christmas-heading-emphasis">
                {CHRISTMAS_EDITION.headlineEmphasis}
              </span>
            </h2>

            <p className="christmas-intro">
              O Natal não começa no brilho das vitrines. Começa{" "}
              <mark className="christmas-sage-mark">em uma manjedoura</mark>,
              onde o próprio Deus entrou na história humana por amor.
            </p>

            {/* Horizontal editorial underline tabs */}
            <div
              className="christmas-tabs"
              role="tablist"
              aria-label="Pilares do verdadeiro significado do Natal"
            >
              {pillars.map((pillar, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={pillar.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`christmas-tab-${pillar.id}`}
                    aria-selected={isActive}
                    aria-controls={`christmas-panel-${pillar.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => selectIndex(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`christmas-tab ${isActive ? "is-active" : ""}`}
                  >
                    <span>{pillar.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Active scripture and reflection */}
            <div
              className="christmas-reading"
              role="tabpanel"
              id={`christmas-panel-${activePillar.id}`}
              aria-labelledby={`christmas-tab-${activePillar.id}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePillar.id}
                  className="christmas-reading-inner"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8, filter: "blur(2px)" }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, filter: "blur(0px)" }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6, filter: "blur(2px)" }
                  }
                  transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                >
                  <div className="christmas-reading-meta">
                    <span className="christmas-reading-sub">
                      {activePillar.subtitle}
                    </span>
                    <span className="christmas-stage-ref">
                      ({activePillar.reference})
                    </span>
                  </div>

                  <blockquote className="christmas-verse">
                    &ldquo;{activePillar.verse}&rdquo;
                  </blockquote>

                  <p className="christmas-reflection">
                    {activePillar.reflection}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="christmas-stage-footer">
              <div className="christmas-pager">
                <button
                  type="button"
                  className="christmas-nav-btn"
                  onClick={() => selectIndex(activeIndex - 1)}
                  aria-label="Reflexão anterior"
                >
                  <ChevronLeft size={17} strokeWidth={1.6} aria-hidden="true" />
                </button>
                <span className="christmas-pager-count" aria-live="polite">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="christmas-nav-btn"
                  onClick={() => selectIndex(activeIndex + 1)}
                  aria-label="Próxima reflexão"
                >
                  <ChevronRight size={17} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </div>

              <a
                href="#cultos"
                onClick={(e) => scrollToSection(e, "cultos")}
                className="christmas-cta-link"
              >
                <span>{CHRISTMAS_EDITION.ctaLabel}</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.6}
                  className="christmas-cta-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Two-panel editorial print spread inspired by ADCIN's TEMP. DE NATAL Instagram campaign */}
        <div className="christmas-campaign-spread">
          {/* Left panel: tactile museum-paper card on textured burgundy velvet */}
          <motion.div
            className="campaign-paper-stage"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="campaign-brass-clip" aria-hidden="true">
              <span className="campaign-brass-hole" />
            </div>

            <div className="campaign-paper-card">
              <div className="campaign-paper-inner">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeCard.id}
                    className="campaign-paper-content"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 8, filter: "blur(2px)" }
                    }
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, filter: "blur(0px)" }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6, filter: "blur(2px)" }
                    }
                    transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <p className="campaign-paper-headline">
                      {activeCard.headline}
                    </p>
                    <span className="campaign-paper-rule" aria-hidden="true" />
                    <p className="campaign-paper-body">{activeCard.body}</p>
                  </motion.div>
                </AnimatePresence>

                <div className="campaign-paper-footer">
                  <span className="campaign-paper-meta">
                    {activeCard.footnote}
                  </span>

                  <div className="campaign-paper-controls">
                    <button
                      type="button"
                      className="campaign-paper-btn"
                      onClick={() => stepCard(-1)}
                      aria-label="Cartão anterior da campanha"
                    >
                      <ChevronLeft size={15} strokeWidth={1.7} aria-hidden="true" />
                    </button>
                    <span className="campaign-paper-count" aria-live="polite">
                      {String(cardIndex + 1).padStart(2, "0")}/
                      {String(totalCards).padStart(2, "0")}
                    </span>
                    <button
                      type="button"
                      className="campaign-paper-btn"
                      onClick={() => stepCard(1)}
                      aria-label="Próximo cartão da campanha"
                    >
                      <ChevronRight size={15} strokeWidth={1.7} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right panel: official Cantata de Natal deep crimson poster invitation */}
          <motion.div
            className="cantata-banner"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
            onPointerMove={handleCantataPointerMove}
            onPointerLeave={handleCantataPointerLeave}
          >
            <div
              ref={cantataGlowRef}
              className="cantata-banner-spotlight"
              aria-hidden="true"
            />
            <div className="cantata-banner-frame">
              <div className="cantata-banner-copy">
                <h3 className="cantata-title">
                  {CHRISTMAS_EDITION.cantata.title}
                </h3>
                <p className="cantata-subtitle">
                  {CHRISTMAS_EDITION.cantata.subtitle}
                </p>
                <p className="cantata-venue">{CHRISTMAS_EDITION.cantata.venue}</p>
              </div>

              <div className="cantata-banner-details">
                <div
                  className="cantata-date-chips"
                  aria-label="Data e horário da Cantata de Natal"
                >
                  <span className="cantata-chip">
                    {CHRISTMAS_EDITION.cantata.date}
                  </span>
                  <span className="cantata-chip">
                    {CHRISTMAS_EDITION.cantata.weekday}
                  </span>
                  <span className="cantata-chip">
                    {CHRISTMAS_EDITION.cantata.time}
                  </span>
                </div>

                <a
                  href="#localizacao"
                  onClick={(e) => scrollToSection(e, "localizacao")}
                  className="cantata-location-link"
                >
                  <span>Ver localização no mapa</span>
                  <ArrowRight
                    size={16}
                    strokeWidth={1.6}
                    className="christmas-cta-arrow"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
