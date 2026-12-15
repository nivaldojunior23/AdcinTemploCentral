"use client";

import { motion } from "framer-motion";
import ImageCarousel, { CarouselSlide } from "./ImageCarousel";

const slides: CarouselSlide[] = [
  { src: "/_MG_9831.jpg", alt: "Igreja reunida em adoração na ADCIN Templo Central" },
  { src: "/IMG_0313.jpg", alt: "Comunhão 1" },
  { src: "/_MG_9677.jpg", alt: "Comunhão 2" },
  { src: "/_MG_9704.jpg", alt: "Comunhão 3" },
  { src: "/_MG_9819.jpg", alt: "Comunhão 4" },
  { src: "/_MG_9846.jpg", alt: "Comunhão 5" },
  { src: "/_MG_9878.jpg", alt: "Comunhão 6" },
];

export default function About() {
  return (
    <section id="sobre" className="about section">
      <div className="container about-container">
        {/* About Text - animate on scroll */}
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>QUEM SOMOS</h2>
          <h3>Somos uma família de fé.</h3>
          <p>
            Uma igreja firmada na Palavra, que ama o Senhor Jesus e
            comprometida em cuidar de pessoas.
          </p>
          <p>
            Cremos que a igreja não é um prédio, é gente. <br />
            Não é um evento, é comunhão. <br />
            Não é apenas um culto, é um estilo de vida. <br />
          </p>
          <p>
            Não importa de onde você vem ou qual é a sua história, na nossa
            casa sempre haverá um lugar especial para você. Junte-se a nós
            nesta jornada de fé!
          </p>
        </motion.div>

        {/* Interactive Image Slider */}
        <motion.div 
          className="about-image-wrapper"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <ImageCarousel slides={slides} />
        </motion.div>
      </div>
    </section>
  );
}
