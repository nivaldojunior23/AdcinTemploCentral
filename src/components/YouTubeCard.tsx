"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export interface YouTubeVideoData {
  id: string;
  title: string;
  thumbnail: string;
  publishedAt: string;
  url: string;
}

interface YouTubeCardProps {
  video: YouTubeVideoData;
  formatDate: (date: string) => string;
}

export default function YouTubeCard({ video, formatDate }: YouTubeCardProps) {
  return (
    <motion.div
      className="youtube-hero-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Video Thumbnail with Play Button */}
      <div className="youtube-thumbnail-container">
        <Image
          src={video.thumbnail}
          alt={video.title}
          className="youtube-thumbnail"
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority
          unoptimized
        />
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-play-btn"
          aria-label="Assistir no YouTube"
        >
          <i className="fas fa-play" style={{ marginLeft: 4 }} aria-hidden="true"></i>
        </a>
      </div>

      {/* Video Information */}
      <div className="youtube-info-container">
        <div className="youtube-badge-row">
          <span className="youtube-badge">
            <i className="fab fa-youtube youtube-badge-icon" aria-hidden="true"></i>
            Último Vídeo
          </span>
        </div>

        <div className="youtube-content">
          <h3 className="youtube-title">{video.title}</h3>

          <p className="youtube-date">
            <i className="far fa-calendar-alt" style={{ marginRight: 8, verticalAlign: "middle" }} aria-hidden="true"></i>
            {formatDate(video.publishedAt)}
          </p>
        </div>

        <div className="youtube-btn-group">
          <a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary youtube-btn-watch"
          >
            Assistir Agora
            <ExternalLink size={15} style={{ marginLeft: 8 }} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
