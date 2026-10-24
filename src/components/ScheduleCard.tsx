"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

export interface ScheduleCardProps {
  icon: React.ReactNode;
  title: string;
  day: string;
  time: string;
  desc: string;
  isFeatured?: boolean;
  variants?: Variants;
}

export default function ScheduleCard({
  icon,
  title,
  day,
  time,
  desc,
  isFeatured = false,
  variants,
}: ScheduleCardProps) {
  return (
    <motion.div
      className={`schedule-card ${isFeatured ? "featured" : ""}`}
      variants={variants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
    >
      <div className="schedule-card-header">
        <span className="day day-badge">{day}</span>
        {isFeatured && <span className="featured-badge">Culto Principal</span>}
      </div>

      <div className="card-icon" aria-hidden="true">
        {icon}
      </div>

      <h3 className="schedule-card-title">{title}</h3>

      <div className="schedule-time-row">
        <i className="far fa-clock time-icon" aria-hidden="true"></i>
        <p className="time">{time}</p>
      </div>

      <p className="desc">{desc}</p>
    </motion.div>
  );
}
