"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";

export interface StudyCardProps {
  title: string;
  desc: string;
  link: string;
  tag?: string;
  onAccess?: () => void;
  variants?: Variants;
}

export default function StudyCard({
  title,
  desc,
  link,
  tag = "Sermão & Slides",
  onAccess,
  variants,
}: StudyCardProps) {
  return (
    <motion.div
      className="study-card"
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="study-card-header">
        <span className="study-tag">{tag}</span>
        <div className="study-icon" aria-hidden="true">
          <BookOpen size={24} />
        </div>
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
          <ExternalLink size={16} style={{ marginLeft: 8 }} aria-hidden="true" />
        </a>
      </div>
    </motion.div>
  );
}
