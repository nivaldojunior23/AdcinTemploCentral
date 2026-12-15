"use client";

import { motion } from "framer-motion";
import {
  CHRISTMAS_EDITION,
  CHRISTMAS_EDITION_ENABLED,
} from "@/config/season";
import InteractiveLightField from "./InteractiveLightField";

export default function Hero() {
  const scrollToElement = (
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
    <section id="inicio" className="hero">
      {/* Ambient Corner Glows (with subtle warm candlelight halo in December) */}
      <div
        className={`hero-glows ${
          CHRISTMAS_EDITION_ENABLED ? "hero-glows-christmas" : ""
        }`}
      />

      {/* Atmospheric interactive December golden embers and soft bokeh */}
      <InteractiveLightField variant="hero" />

      {/* Soft painted-style vertical Bethlehem starlight ray (inspired by ADCIN December posts) */}
      {CHRISTMAS_EDITION_ENABLED && (
        <div className="hero-starlight-ray" aria-hidden="true" />
      )}
      
      {/* Visual background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-900/40 pointer-events-none" style={{ zIndex: 2 }} />
      
      {/* Minimalist corner tags (TEMP. DE / NATAL during December, CRTC normally) */}
      <div className="hero-decor-tag top-left">
        {CHRISTMAS_EDITION_ENABLED ? CHRISTMAS_EDITION.heroCorners.topLeft : ""}
      </div>
      <div className="hero-decor-tag top-right">
        {CHRISTMAS_EDITION_ENABLED ? CHRISTMAS_EDITION.heroCorners.topRight : ""}
      </div>
      <div className="hero-decor-tag bottom-left">
        {CHRISTMAS_EDITION_ENABLED ? CHRISTMAS_EDITION.heroCorners.bottomLeft : ""}
      </div>
      <div className="hero-decor-tag bottom-right">
        {CHRISTMAS_EDITION_ENABLED ? CHRISTMAS_EDITION.heroCorners.bottomRight : "CRTC"}
      </div>
      
      <div className="hero-content container" style={{ position: "relative", zIndex: 3 }}>
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          UMA FAMÍLIA <br /> <span className="highlight-text">PARA PERTENCER</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          A ADCIN – Templo Central é uma casa onde pessoas reais encontram um
          Deus real, onde ninguém precisa fingir ser perfeito para ser amado,
          onde caminhamos juntos, aprendendo a seguir a Cristo todos os dias.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="https://www.youtube.com/@adcintemplocentral./streams"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Assista Online
          </a>
          <a 
            href="#localizacao" 
            onClick={(e) => scrollToElement(e, "localizacao")} 
            className="btn btn-secondary"
          >
            Como Chegar
          </a>
        </motion.div>
      </div>
    </section>
  );
}
