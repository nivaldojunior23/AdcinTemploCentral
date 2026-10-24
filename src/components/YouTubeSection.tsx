"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import YouTubeCard, { YouTubeVideoData } from "./YouTubeCard";

export default function YouTubeSection() {
  const [video, setVideo] = useState<YouTubeVideoData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchLatestVideo() {
      try {
        setLoading(true);
        const res = await fetch("/api/youtube");
        if (!res.ok) {
          throw new Error("Falha ao buscar vídeo");
        }
        const data = await res.json();
        setVideo(data);
      } catch (err) {
        console.error("Failed to load latest YouTube video", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchLatestVideo();
  }, []);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return new Intl.DateTimeFormat("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(date);
    } catch {
      return "Data indisponível";
    }
  };

  return (
    <section id="youtube" className="youtube-section section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          Mensagens e Ministrações
        </motion.h2>
        
        <motion.p 
          className="section-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Acompanhe nossas ministrações, devocionais e mensagens edificantes diretamente no YouTube. 
          Um espaço preparado para fortalecer a sua jornada de fé onde quer que você esteja.
        </motion.p>

        {loading ? (
          /* Loading Skeleton card */
          <div className="youtube-hero-card">
            <div className="youtube-thumbnail-container skeleton" />
            <div className="youtube-info-container" style={{ flex: 0.8, display: "flex", flexDirection: "column", gap: 16 }}>
              <div className="skeleton skeleton-text" style={{ width: "30%", height: 30, borderRadius: 20 }} />
              <div className="skeleton skeleton-text" style={{ width: "90%", height: 28 }} />
              <div className="skeleton skeleton-text" style={{ width: "80%", height: 28 }} />
              <div className="skeleton skeleton-text" style={{ width: "50%", height: 20 }} />
              <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
                <div className="skeleton" style={{ width: 140, height: 48, borderRadius: 9999 }} />
                <div className="skeleton" style={{ width: 160, height: 48, borderRadius: 9999 }} />
              </div>
            </div>
          </div>
        ) : !error && video ? (
          <YouTubeCard video={video} formatDate={formatDate} />
        ) : (
          <div className="align-center" style={{ padding: 40 }}>
            <p className="section-subtitle">Não foi possível carregar o último vídeo no momento. Visite nosso canal diretamente.</p>
            <a 
              href="https://youtube.com/@adcintemplocentral" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              Acessar Canal do YouTube
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
