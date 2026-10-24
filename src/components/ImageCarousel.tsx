"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselSlide {
  src: string;
  alt: string;
}

interface ImageCarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export default function ImageCarousel({
  slides,
  autoPlayInterval = 3000,
}: ImageCarouselProps) {
  const [[page, direction], setPage] = useState<[number, number]>([0, 0]);
  const [isPaused, setIsPaused] = useState(false);

  const slideIndex = ((page % slides.length) + slides.length) % slides.length;

  const paginate = useCallback(
    (newDirection: number) => {
      setPage(([prevPage]) => [prevPage + newDirection, newDirection]);
    },
    []
  );

  const goToSlide = (targetIndex: number) => {
    const diff = targetIndex - slideIndex;
    if (diff !== 0) {
      setPage(([prevPage]) => [prevPage + diff, diff > 0 ? 1 : -1]);
    }
  };

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      paginate(1);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [isPaused, autoPlayInterval, paginate]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      paginate(-1);
    } else if (e.key === "ArrowRight") {
      paginate(1);
    }
  };

  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset: number, velocity: number) => {
    return Math.abs(offset) * velocity;
  };

  return (
    <div
      className="carousel-container"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Carrossel de fotos da igreja"
    >
      <div className="carousel-viewport">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={page}
            src={slides[slideIndex].src}
            alt={slides[slideIndex].alt}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 280, damping: 30 },
              opacity: { duration: 0.25 },
            }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_e, { offset, velocity }) => {
              const swipe = swipePower(offset.x, velocity.x);

              if (swipe < -swipeConfidenceThreshold || offset.x < -60) {
                paginate(1);
              } else if (swipe > swipeConfidenceThreshold || offset.x > 60) {
                paginate(-1);
              }
            }}
            className="carousel-slide-image"
          />
        </AnimatePresence>

        {/* Slide Counter Badge */}
        <div className="carousel-counter" aria-live="polite">
          <span>{String(slideIndex + 1).padStart(2, "0")}</span>
          <span className="carousel-counter-divider">/</span>
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          className="carousel-arrow carousel-arrow-prev"
          onClick={() => paginate(-1)}
          aria-label="Foto anterior"
        >
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-next"
          onClick={() => paginate(1)}
          aria-label="Próxima foto"
        >
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      {/* Navigation Dots */}
      <div className="about-slider-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Ir para foto ${index + 1}`}
            onClick={() => goToSlide(index)}
            className={`about-slider-dot ${index === slideIndex ? "active" : ""}`}
          />
        ))}
      </div>
    </div>
  );
}
