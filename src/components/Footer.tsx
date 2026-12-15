"use client";

import { useRef } from "react";
import {
  CHRISTMAS_EDITION,
  CHRISTMAS_EDITION_ENABLED,
} from "@/config/season";
import SeasonalLights from "./SeasonalLights";

export default function Footer() {
  const scriptureGlowRef = useRef<HTMLDivElement | null>(null);

  const handleScriptureMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!CHRISTMAS_EDITION_ENABLED || e.pointerType !== "mouse") return;
    const glow = scriptureGlowRef.current;
    if (!glow) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    glow.style.opacity = "1";
    glow.style.transform = `translate3d(${x - 180}px, ${y - 110}px, 0)`;
  };

  const handleScriptureLeave = () => {
    if (scriptureGlowRef.current) {
      scriptureGlowRef.current.style.opacity = "0";
    }
  };
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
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
    <footer className="footer">
      {/* Scripture Quote Header */}
      <div
        className={`footer-scripture ${
          CHRISTMAS_EDITION_ENABLED ? "footer-scripture-christmas" : ""
        }`}
        onPointerMove={handleScriptureMove}
        onPointerLeave={handleScriptureLeave}
      >
        <SeasonalLights variant="footer" />
        {CHRISTMAS_EDITION_ENABLED && (
          <div
            ref={scriptureGlowRef}
            className="footer-scripture-spotlight"
            aria-hidden="true"
          />
        )}
        <div className="container footer-scripture-inner">
          {CHRISTMAS_EDITION_ENABLED ? (
            <>
              <p className="scripture-text">
                &ldquo;{CHRISTMAS_EDITION.footerScripture.text}&rdquo;
              </p>
              <div className="footer-scripture-meta">
                <span className="footer-scripture-rule" aria-hidden="true" />
                <span className="scripture-ref">
                  {CHRISTMAS_EDITION.footerScripture.reference}
                </span>
                <span className="footer-scripture-rule" aria-hidden="true" />
              </div>
            </>
          ) : (
            <>
              <p className="scripture-text">
                &ldquo;Alegrei-me quando me disseram: Vamos à casa do Senhor.&rdquo;
              </p>
              <span className="scripture-ref">Salmos 122:1</span>
            </>
          )}
        </div>
      </div>

      <div className="container footer-container">
        {/* Column 1: Brand Info */}
        <div className="footer-brand">
          <h3>Adcin Templo Central</h3>
          <p>Uma igreja família para você e sua casa.</p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-links">
          <h4>Navegação</h4>
          <ul>
            <li>
              <a href="#inicio" onClick={(e) => scrollToSection(e, "inicio")}>
                Início
              </a>
            </li>
            <li>
              <a href="#sobre" onClick={(e) => scrollToSection(e, "sobre")}>
                Sobre Nós
              </a>
            </li>
            <li>
              <a href="#cultos" onClick={(e) => scrollToSection(e, "cultos")}>
                Cultos
              </a>
            </li>
            <li>
              <a href="#youtube" onClick={(e) => scrollToSection(e, "youtube")}>
                Vídeos
              </a>
            </li>
            <li>
              <a href="#estudos" onClick={(e) => scrollToSection(e, "estudos")}>
                Estudos
              </a>
            </li>
            <li>
              <a href="#localizacao" onClick={(e) => scrollToSection(e, "localizacao")}>
                Localização
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Connect Info */}
        <div className="footer-social">
          <h4>Conecte-se conosco</h4>
          <div className="social-icons">
            <a
              href="https://www.instagram.com/adcin.templocentral?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.facebook.com/adcin.templocentral"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f" aria-hidden="true"></i>
            </a>
            <a
              href="https://www.youtube.com/@adcintemplocentral."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <i className="fab fa-youtube" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Adcin Templo Central. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
