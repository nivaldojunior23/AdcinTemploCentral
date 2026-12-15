"use client";

import React from "react";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";

export interface StudyCardProps {
  title: string;
  desc: string;
  link: string;
  tag?: string;
  image?: string;
  imageAlt?: string;
  onAccess?: () => void;
  variants?: Variants;
}

export default function StudyCard({
  title,
  desc,
  link,
  tag = "Sermão & Slides",
  image,
  imageAlt,
  onAccess,
  variants,
}: StudyCardProps) {
  return (
    <motion.div
      className={`study-card ${image ? "study-card-with-media" : ""}`}
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    >
      {image && (
        <div className="study-media-container">
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 960px) 100vw, 44vw"
            className="study-media-img"
          />
        </div>
      )}

      <div className="study-body">
        <div className="study-card-header">
          <span className="study-tag">
            <BookOpen size={14} strokeWidth={2} aria-hidden="true" />
            <span>{tag}</span>
          </span>
        </div>

        <div className="study-content">
          <h3 className="study-title">{title}</h3>
          <p className="study-desc">{desc}</p>
        </div>

        <div className="study-footer">
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary study-btn"
            onClick={onAccess}
          >
            Acessar Material
            <ExternalLink size={15} style={{ marginLeft: 8 }} aria-hidden="true" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
